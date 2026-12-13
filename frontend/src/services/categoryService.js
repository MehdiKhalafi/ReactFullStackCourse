import api from "./api";

const categoryService = {
    getAll: async () => {
        const response = await api.get("/api/categories");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/api/categories/${id}`);
        return response.data;
    },

    create: async (category) => {
        const response = await api.post("/api/categories", category);
        return response.data;
    },

    update: async (id, category) => {
        const response = await api.put(`/api/categories/${id}`, category);
        return response.data;
    },

    delete: async (id) => {
        await api.delete(`/api/categories/${id}`);
    }
};

export default categoryService;
