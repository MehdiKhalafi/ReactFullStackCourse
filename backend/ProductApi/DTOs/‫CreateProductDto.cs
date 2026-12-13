
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace ProductApi.DTOs;

public class CreateProductDto
{
    [Required(ErrorMessage = "نام محصول الزامی است")]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;

    [StringLength(500)]
    public string Description { get; set; } = string.Empty;

    [Range(typeof(decimal), "0.01", "999999999")]
    public decimal Price { get; set; }

    [Range(0, 1000000)]
    public int Stock { get; set; }
    
    [Range(1, int.MaxValue, ErrorMessage = "انتخاب دسته‌بندی الزامی است")]
    public int CategoryId { get; set; }

    public IFormFile? Image { get; set; }
}
