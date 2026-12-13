using Microsoft.AspNetCore.Mvc;
using ProductApi.DTOs;
using ProductApi.Services;
using ProductApi.Models;

namespace ProductApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly ICategoryService _categoryService;

    public CategoriesController(ICategoryService categoryService)
    {
        _categoryService = categoryService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var categories = await _categoryService.GetAllAsync();

        return Ok(categories);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
    var category = await _categoryService.GetByIdAsync(id);

    if (category == null)
        return NotFound();

    return Ok(category);
    }

    [HttpPost]
public async Task<IActionResult> Create(CreateCategoryDto dto)
{
    var category = await _categoryService.CreateAsync(dto);

    return CreatedAtAction(
        nameof(GetById),
        new { id = category.Id },
        category
    );
}

[HttpPut("{id:int}")]
public async Task<IActionResult> Update(int id, UpdateCategoryDto dto)
{
    var category = await _categoryService.UpdateAsync(id, dto);

    if (category == null)
        return NotFound();

    return Ok(category);
}
[HttpDelete("{id:int}")]
public async Task<IActionResult> Delete(int id)
{
    var result = await _categoryService.DeleteAsync(id);

    if (result == CategoryDeleteResult.NotFound)
        return NotFound(new { message = "دسته‌بندی موردنظر پیدا نشد." });

    if (result == CategoryDeleteResult.HasProducts)
        return Conflict(new { message = "این دسته‌بندی دارای محصول است و امکان حذف آن وجود ندارد." });

    return NoContent();
}

}

