using ProductApi.DTOs;

namespace ProductApi.Services;

public interface IDashboardService
{
    Task<DashboardDto> GetDashboardAsync();
}