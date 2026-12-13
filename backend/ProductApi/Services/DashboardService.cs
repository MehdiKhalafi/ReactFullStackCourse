using Microsoft.EntityFrameworkCore;
using ProductApi.Data;
using ProductApi.DTOs;

namespace ProductApi.Services;

public class DashboardService : IDashboardService
{
    private readonly AppDbContext _context;

    public DashboardService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<DashboardDto> GetDashboardAsync()
    {
        // تعداد کل محصولات
        var totalProducts = await _context.Products.CountAsync();

        // تعداد محصولات موجود
        var availableProducts = await _context.Products
            .CountAsync(p => p.Stock > 0);

        // تعداد محصولات ناموجود
        var unavailableProducts = await _context.Products
            .CountAsync(p => p.Stock == 0);

        // ارزش کل موجودی انبار
        var totalInventoryValue = await _context.Products
            .SumAsync(p => (decimal?)(p.Price * p.Stock)) ?? 0m;

        // پنج محصول آخر ثبت‌شده
        var recentProducts = await _context.Products
            .AsNoTracking()
            .OrderByDescending(p => p.CreatedAt)
            .Take(5)
            .Select(p => new RecentProductDto
            {
                Id = p.Id,
                Name = p.Name,
                Price = p.Price,
                Stock = p.Stock,
                CreatedAt = p.CreatedAt
            })
            .ToListAsync();

        return new DashboardDto
        {
            TotalProducts = totalProducts,
            AvailableProducts = availableProducts,
            UnavailableProducts = unavailableProducts,
            TotalInventoryValue = totalInventoryValue,
            RecentProducts = recentProducts
        };
    }
}