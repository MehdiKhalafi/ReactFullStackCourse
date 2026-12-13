import api from "./api";

const dashboardService = {
    getDashboard: async (signal) => {
        const response = await api.get("/api/dashboard", { signal });
        return response.data;
    }
};

export default dashboardService;