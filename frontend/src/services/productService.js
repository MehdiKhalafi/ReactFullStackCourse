import api from "./api";

const productService = {
    getAll: async () => {
        const response = await api.get("/api/products");
        return response.data;
    },

    getPaged: async (
        pageNumber,
        pageSize,
        searchTerm,
        stockFilter,
        sortOrder,
        signal
    ) => {
        const response = await api.get("/api/products/paged", {
            params: {
                pageNumber,
                pageSize,
                searchTerm,
                stockFilter,
                sortOrder
            },
            signal
        });

        return response.data;
    },

    getById: async (id, signal) => {
        const response = await api.get(`/api/products/${id}`, {
            signal
        });

        return response.data;
    },

   create: async (product) => {
    const formData = new FormData();

    Object.keys(product).forEach((key) => {
        if (key === "image") {
            if (product[key]) {
                formData.append("Image", product[key]);
            }
        } else {
            formData.append(key, product[key]);
        }
    });

    const response = await api.post("/api/products", formData);
    return response.data;
},

   update: async (id, product) => {
    const formData = new FormData();

    Object.keys(product).forEach((key) => {
        if (key === "image") {
            if (product[key]) {
                formData.append("Image", product[key]);
            }
        } else {
            formData.append(key, product[key]);
        }
    });

    const response = await api.put(`/api/products/${id}`, formData);
    return response.data;
},

    delete: async (id) => {
        await api.delete(`/api/products/${id}`);
    }
};

export default productService;
