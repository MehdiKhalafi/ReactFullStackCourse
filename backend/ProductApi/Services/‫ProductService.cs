using Microsoft.EntityFrameworkCore;
using ProductApi.Data;
using ProductApi.DTOs;
using ProductApi.Models;
using Microsoft.AspNetCore.Hosting;

namespace ProductApi.Services;

public class ProductService : IProductService
{
    private readonly AppDbContext _context;
    private readonly IWebHostEnvironment _environment;

    // public ProductService(AppDbContext context)
    // {
    //     _context = context;
    // }

    public ProductService(
    AppDbContext context,
    IWebHostEnvironment environment)
{
    _context = context;
    _environment = environment;
}



private async Task<string?> SaveImageAsync(IFormFile? image)
{
    if (image == null || image.Length == 0)
        return null;

    const long maxFileSize = 5 * 1024 * 1024;

    if (image.Length > maxFileSize)
        throw new ArgumentException("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");

    var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".webp" };

    var extension = Path.GetExtension(image.FileName).ToLowerInvariant();

    if (!allowedExtensions.Contains(extension))
        throw new ArgumentException("فرمت تصویر مجاز نیست.");

    var uploadsFolder = Path.Combine(
        _environment.WebRootPath,
        "images",
        "products"
    );

    Directory.CreateDirectory(uploadsFolder);

    var fileName = $"{Guid.NewGuid()}{extension}";
    var filePath = Path.Combine(uploadsFolder, fileName);

    await using (var stream = new FileStream(filePath, FileMode.Create))
    {
        await image.CopyToAsync(stream);
    }

    return $"/images/products/{fileName}";
}


    public async Task<List<Product>> GetAllAsync()
    {
        return await _context.Products
            .AsNoTracking()
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();
    }

    public async Task<Product?> GetByIdAsync(int id)
    {
        return await _context.Products
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == id);
    }

   public async Task<Product> CreateAsync(CreateProductDto dto)
    {
    var categoryExists = await _context.Categories
        .AnyAsync(c => c.Id == dto.CategoryId);

    if (!categoryExists)
    {
        throw new ArgumentException("دسته‌بندی انتخاب‌شده وجود ندارد");
    }

    var product = new Product
    {
        Name = dto.Name,
        Description = dto.Description,
        Price = dto.Price,
        Stock = dto.Stock,
       CategoryId = dto.CategoryId,
       ImageUrl = await SaveImageAsync(dto.Image)
    };

    _context.Products.Add(product);
    await _context.SaveChangesAsync();

    return product;
    }

    public async Task<Product?> UpdateAsync(
    int id,
    UpdateProductDto dto
)
{
    var product = await _context.Products.FindAsync(id);

    if (product == null)
        return null;

    var categoryExists = await _context.Categories
        .AnyAsync(c => c.Id == dto.CategoryId);

    if (!categoryExists)
    {
        throw new ArgumentException("دسته‌بندی انتخاب‌شده وجود ندارد");
    }

    product.Name = dto.Name;
    product.Description = dto.Description;
    product.Price = dto.Price;
    product.Stock = dto.Stock;
    product.CategoryId = dto.CategoryId;

if (dto.Image != null && dto.Image.Length > 0)
{
    var newImageUrl = await SaveImageAsync(dto.Image);

    if (product.ImageUrl != null)
    {
        var oldImagePath = Path.Combine(
            _environment.WebRootPath,
            product.ImageUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar)
        );

        if (System.IO.File.Exists(oldImagePath))
        {
            System.IO.File.Delete(oldImagePath);
        }
    }

    product.ImageUrl = newImageUrl;
}



    await _context.SaveChangesAsync();

    return product;
}

   public async Task<bool> DeleteAsync(int id)
{
    var product = await _context.Products.FindAsync(id);

    if (product == null)
        return false;

    if (!string.IsNullOrWhiteSpace(product.ImageUrl))
    {
        var imagePath = Path.Combine(
            _environment.WebRootPath,
            product.ImageUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar)
        );

        if (System.IO.File.Exists(imagePath))
        {
            System.IO.File.Delete(imagePath);
        }
    }

    _context.Products.Remove(product);
    await _context.SaveChangesAsync();

    return true;
}

    public async Task<PaginatedResult<Product>> GetPagedAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm,
        string? stockFilter,
        string? sortOrder
    )
    {
        pageNumber = Math.Max(1, pageNumber);
        pageSize = Math.Clamp(pageSize, 1, 100);

        IQueryable<Product> query = _context.Products
            .AsNoTracking();

        // Search
        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            var term = searchTerm.Trim();

            query = query.Where(p =>
                p.Name.Contains(term)
            );
        }

        // Stock Filter
        if (stockFilter == "available")
        {
            query = query.Where(p => p.Stock > 0);
        }
        else if (stockFilter == "unavailable")
        {
            query = query.Where(p => p.Stock == 0);
        }

        // Sorting
        query = sortOrder switch
        {
            "name" => query.OrderBy(p => p.Name),
            "price-asc" => query.OrderBy(p => p.Price),
            "price-desc" => query.OrderByDescending(p => p.Price),
            _ => query.OrderByDescending(p => p.CreatedAt)
        };

        var totalCount = await query.CountAsync();

        var totalPages = (int)Math.Ceiling(
            totalCount / (double)pageSize
        );

        // اگر صفحه درخواستی از آخرین صفحه بیشتر باشد
        if (totalPages > 0 && pageNumber > totalPages)
        {
            pageNumber = totalPages;
        }

        var products = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return new PaginatedResult<Product>
        {
            Items = products,
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize,
            TotalPages = totalPages
        };
    }
}