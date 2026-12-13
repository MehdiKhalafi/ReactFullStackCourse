import { useEffect, useState } from "react";
import productService from "../services/productService";
import getErrorMessage from "../utils/errorHandler";

function ProductDetailsPage({ productId, onBack }) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadProduct() {
            try {
                setLoading(true);
                setError("");

                const data = await productService.getById(
                    productId,
                    controller.signal
                );

                setProduct(data);
            } catch (err) {
                if (err.code !== "ERR_CANCELED") {
                    setError(getErrorMessage(err));
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProduct();

        return () => controller.abort();
    }, [productId]);

    if (loading) {
        return (
            <div className="dashboard-message">
                در حال دریافت اطلاعات محصول...
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard-error">
                <p>{error}</p>
                <button onClick={onBack}>
                    بازگشت به محصولات
                </button>
            </div>
        );
    }

    if (!product) {
        return null;
    }

    return (
        <div className="product-details-page">
            <div className="page-header">
                <div>
                    <h2>جزئیات محصول</h2>
                    <p>مشاهده اطلاعات کامل محصول</p>
                </div>

                <button
                    className="add-button"
                    onClick={onBack}
                >
                    بازگشت به محصولات
                </button>
            </div>

            <div className="product-details-card">
                {product.imageUrl && (
            <div className="product-details-image">
            <img
            src={`${import.meta.env.VITE_API_BASE_URL}${product.imageUrl}`}
            alt={product.name}
            />
    </div>
)}
                <div className="product-details-header">
                    <h3>{product.name}</h3>
                    <span className="product-details-id">
                        شناسه: {product.id.toLocaleString("fa-IR")}
                    </span>
                </div>

                <div className="product-details-grid">
                    <div className="detail-item">
                        <span>قیمت محصول</span>
                        <strong>
                            {Number(product.price).toLocaleString("fa-IR")} تومان
                        </strong>
                    </div>

                    <div className="detail-item">
                        <span>موجودی انبار</span>
                        <strong>
                            {product.stock.toLocaleString("fa-IR")}
                        </strong>
                    </div>

                    <div className="detail-item">
                        <span>وضعیت موجودی</span>
                        <strong>
                            {product.stock > 0 ? "موجود" : "ناموجود"}
                        </strong>
                    </div>

                    <div className="detail-item">
                        <span>تاریخ ثبت</span>
                        <strong>
                            {product.createdAt
                                ? new Date(product.createdAt).toLocaleDateString("fa-IR")
                                : "-"}
                        </strong>
                    </div>
                </div>

                <div className="product-description">
                    <h4>توضیحات محصول</h4>
                    <p>
                        {product.description || "توضیحاتی برای این محصول ثبت نشده است."}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ProductDetailsPage;
