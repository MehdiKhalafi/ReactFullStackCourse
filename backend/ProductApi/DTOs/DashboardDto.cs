namespace ProductApi.DTOs;

public class DashboardDto
{
    public int TotalProducts { get; set; }

    public int AvailableProducts { get; set; }

    public int UnavailableProducts { get; set; }

    public decimal TotalInventoryValue { get; set; }

    public List<RecentProductDto> RecentProducts { get; set; } = new();
}