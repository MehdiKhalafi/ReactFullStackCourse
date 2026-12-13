using ProductApi.DTOs;
using ProductApi.Models;

namespace ProductApi.Services;

public interface ICategoryService
{
    Task<List<Category>> GetAllAsync();
    Task<Category?> GetByIdAsync(int id);
    Task<Category> CreateAsync(CreateCategoryDto dto);
    Task<Category?> UpdateAsync(int id, UpdateCategoryDto dto);
    Task<CategoryDeleteResult> DeleteAsync(int id);
}
