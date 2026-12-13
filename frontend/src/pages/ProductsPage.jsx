
import { useEffect, useState } from "react";
import productService from "../services/productService";
import categoryService from "../services/categoryService";

import ProductTable from "../components/products/ProductTable";
import ProductForm from "../components/products/ProductForm";
import Pagination from "../components/products/Pagination";
import ProductDetailsPage from "./ProductDetailsPage";
import getErrorMessage from "../utils/errorHandler";

function ProductsPage() {

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);


    // Search, Filter, Sort
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
    const [stockFilter, setStockFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState("newest");

    // Products
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedProductId, setSelectedProductId] = useState(null);

    // UI States
    const [loading, setLoading] = useState(true);
    const [hasLoaded, setHasLoaded] = useState(false);

    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    // Refresh data after CRUD operations
    const [refreshKey, setRefreshKey] = useState(0);

// Debounce Search
useEffect(() => {

    const timer = setTimeout(() => {
        setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => {
        clearTimeout(timer);
    };

}, [searchTerm]);




useEffect(() => {
    async function loadCategories() {
        try {
            const data = await categoryService.getAll();
            setCategories(data);
        } catch (error) {
            console.error("خطا در دریافت دسته‌بندی‌ها:", error);
        }
    }

    loadCategories();
}, []);




    // Load Products from Server
    

useEffect(() => {

    const controller = new AbortController();

    async function loadProducts() {

        try {
            setLoading(true);
            setError("");

            const result = await productService.getPaged(
                currentPage,
                pageSize,
                debouncedSearchTerm,
                stockFilter,
                sortOrder,
                controller.signal
            );

            setProducts(result.items);
            setTotalCount(result.totalCount);
            setTotalPages(result.totalPages);

            setHasLoaded(true);

            if (result.pageNumber !== currentPage) {
                setCurrentPage(result.pageNumber);
            }
        }
        catch (err) {

            if (err.code === "ERR_CANCELED") {
                return;
            }

            console.error("Load Products Error:", err);

            setError(getErrorMessage(err));
        }
        finally {

            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }

    loadProducts();

    return () => {
        controller.abort();
    };

}, [
    currentPage,
    pageSize,
    debouncedSearchTerm,
    stockFilter,
    sortOrder,
    refreshKey
]);





    // Add Product
    function handleAdd() {
        setEditingProduct(null);
        setSuccessMessage("");
        setError("");
        setShowForm(true);
    }


    // Edit Product
    function handleEdit(product) {
        setEditingProduct(product);
        setSuccessMessage("");
        setError("");
        setShowForm(true);
    }

    // View Product Details
    function handleView(productId) {
        setSelectedProductId(productId);
        setShowForm(false);
        setEditingProduct(null);
        setError("");
        setSuccessMessage("");
    }

    // Create Product
    async function handleCreate(product) {

        try {
            setError("");
            setSuccessMessage("");

            await productService.create(product);

            setShowForm(false);
            setEditingProduct(null);

            setSuccessMessage("محصول با موفقیت ثبت شد");

            if (currentPage === 1) {
                setRefreshKey(previous => previous + 1);
            } else {
                setCurrentPage(1);
            }
        }
        catch (err) {

            console.error("Create Product Error:", err);

           setError(getErrorMessage(err));
        }
    }


    // Update Product
    async function handleUpdate(product) {

        try {
            setError("");
            setSuccessMessage("");

            await productService.update(
                editingProduct.id,
                product
            );

            setShowForm(false);
            setEditingProduct(null);

            setSuccessMessage("محصول با موفقیت ویرایش شد");

            // Reload current page from server
            setRefreshKey(previous => previous + 1);
        }
        catch (err) {

            console.error("Update Product Error:", err);

           setError(getErrorMessage(err));
        }
    }


    // Delete Product
    async function handleDelete(id) {

        const confirmed = window.confirm(
            "آیا از حذف این محصول اطمینان دارید؟"
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccessMessage("");

            await productService.delete(id);

            setSuccessMessage("محصول با موفقیت حذف شد");

            // If the deleted product was the only item
            // on this page, go to the previous page.
            if (products.length === 1 && currentPage > 1) {
                setCurrentPage(previous => previous - 1);
            } else {
                setRefreshKey(previous => previous + 1);
            }
        }
        catch (err) {

            console.error("Delete Product Error:", err);

           setError(getErrorMessage(err));
        }
    }


    // Form Submit
    async function handleFormSubmit(product) {

        if (editingProduct) {
            await handleUpdate(product);
        } else {
            await handleCreate(product);
        }
    }


    // Cancel Form
    function handleCancel() {
        setShowForm(false);
        setEditingProduct(null);
        setError("");
    }

    if (selectedProductId !== null) {
    return (
        <ProductDetailsPage
            productId={selectedProductId}
            onBack={() => setSelectedProductId(null)}
        />
    );
}

    return (

        <div className="products-page">

            <div className="page-header">

                <div>
                    <h1>مدیریت محصولات</h1>
                    <p>مشاهده و مدیریت محصولات فروشگاه</p>
                </div>

                <button
                    className="add-button"
                    onClick={handleAdd}
                >
                    + افزودن محصول
                </button>

            </div>


            {/* Success Message */}
            {successMessage && (
                <p className="success-message">
                    {successMessage}
                </p>
            )}


            {/* Error Message */}
            
{error && (
    <div className="error-container">

        <p className="error">
            {error}
        </p>

        <button
            className="retry-button"
            onClick={() => {
                setRefreshKey(previous => previous + 1);
            }}
        >
            تلاش مجدد
        </button>

    </div>
)}



            {/* Search, Filter, Sort */}
            <div className="product-toolbar">

                {/* Search */}
                <div className="search-box">

                    <input
                        type="text"
                        placeholder="جست‌وجوی نام محصول..."
                        value={searchTerm}
                        onChange={event => {
                            setSearchTerm(event.target.value);
                            setCurrentPage(1);
                        }}
                    />

                </div>


                {/* Stock Filter */}
                <div className="filter-box">

                    <label>وضعیت موجودی:</label>

                    <select
                        value={stockFilter}
                        onChange={event => {
                            setStockFilter(event.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="all">همه محصولات</option>
                        <option value="available">موجود</option>
                        <option value="unavailable">ناموجود</option>
                    </select>

                </div>


                {/* Sorting */}
                <div className="sort-box">

                    <label>مرتب‌سازی:</label>

                    <select
                        value={sortOrder}
                        onChange={event => {
                            setSortOrder(event.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="newest">جدیدترین</option>
                        <option value="name">نام محصول</option>
                        <option value="price-asc">قیمت: کم به زیاد</option>
                        <option value="price-desc">قیمت: زیاد به کم</option>
                    </select>

                </div>

            </div>


            {/* Product Form */}
            {showForm && (

                <div className="form-card">

                    <h2>
                        {editingProduct
                            ? "ویرایش محصول"
                            : "ثبت محصول جدید"}
                    </h2>

                    <ProductForm
                        initialData={editingProduct}
                        submitLabel={
                            editingProduct
                                ? "ذخیره تغییرات"
                                : "ثبت محصول"
                        }
                        onSubmit={handleFormSubmit}
                        onCancel={handleCancel}
                        categories={categories}
                    />

                </div>

            )}


          {/* Initial Loading */}
          {loading && !hasLoaded && (
          <p className="loading">
          در حال دریافت اطلاعات...
          </p>
        )}

{/* Refreshing */}
{loading && hasLoaded && (
    <p className="loading">
        در حال به‌روزرسانی اطلاعات...
    </p>
)}

            {/* Products List */}
            {hasLoaded  && (

                <>

                    <div className="product-count">
                        تعداد محصولات: {totalCount}
                    </div>


                    {/* Page Size */}
                    <div className="page-size-box">

                        <label>تعداد نمایش در هر صفحه:</label>

                        <select
                            value={pageSize}
                            onChange={event => {
                                setPageSize(Number(event.target.value));
                                setCurrentPage(1);
                            }}
                        >
                            <option value={5}>۵ محصول</option>
                            <option value={10}>۱۰ محصول</option>
                            <option value={20}>۲۰ محصول</option>
                            <option value={50}>۵۰ محصول</option>
                        </select>

                    </div>


                    {products.length > 0 ? (

                        <>

                            <ProductTable
                                products={products}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                                onView={handleView}
                            />


                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />


                            <div className="pagination-info">
                                صفحه {currentPage} از {totalPages}
                            </div>

                        </>

                    ) : (

                        <p className="empty-state">
                            محصولی با مشخصات جست‌وجوشده پیدا نشد.
                        </p>

                    )}

                </>

            )}

        </div>

    );
}

export default ProductsPage;
