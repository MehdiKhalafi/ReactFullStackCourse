using ProductApi.DTOs;
using ProductApi.Models;

namespace ProductApi.Services;

public interface IProductService
{
    Task<List<Product>> GetAllAsync();
    Task<Product?> GetByIdAsync(int id);
    Task<Product> CreateAsync(CreateProductDto dto);
    Task<Product?> UpdateAsync(int id, UpdateProductDto dto);
    Task<bool> DeleteAsync(int id);

    Task<PaginatedResult<Product>> GetPagedAsync(
        int pageNumber,
        int pageSize,
        string? searchTerm,
        string? stockFilter,
        string? sortOrder
    );
}