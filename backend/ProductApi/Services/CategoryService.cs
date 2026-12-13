using Microsoft.EntityFrameworkCore;
using ProductApi.Data;
using ProductApi.DTOs;
using ProductApi.Models;

namespace ProductApi.Services;

public class CategoryService : ICategoryService
{
    private readonly AppDbContext _context;

    public CategoryService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Category>> GetAllAsync()
    {
        return await _context.Categories
            .AsNoTracking()
            .OrderBy(c => c.Name)
            .ToListAsync();
    }

    public async Task<Category?> GetByIdAsync(int id)
    {
        return await _context.Categories
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<Category> CreateAsync(CreateCategoryDto dto)
    {
        var category = new Category
        {
            Name = dto.Name,
            Description = dto.Description
        };

        _context.Categories.Add(category);

        await _context.SaveChangesAsync();

        return category;
    }

    public async Task<Category?> UpdateAsync(int id, UpdateCategoryDto dto)
    {
        var existingCategory = await _context.Categories
            .FindAsync(id);

        if (existingCategory == null)
            return null;

        existingCategory.Name = dto.Name;
        existingCategory.Description = dto.Description;

        await _context.SaveChangesAsync();

        return existingCategory;
    }

   public async Task<CategoryDeleteResult> DeleteAsync(int id)
{
    var category = await _context.Categories
        .FindAsync(id);

    if (category == null)
        return CategoryDeleteResult.NotFound;

    var hasProducts = await _context.Products
        .AnyAsync(p => p.CategoryId == id);

    if (hasProducts)
        return CategoryDeleteResult.HasProducts;

    _context.Categories.Remove(category);

    await _context.SaveChangesAsync();

    return CategoryDeleteResult.Deleted;
}
}
