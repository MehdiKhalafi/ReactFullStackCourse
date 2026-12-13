function ProductRow({ product, onDelete, onEdit, onView }) {
    return (
        <tr>
            <td>{product.id}</td>
            <td>
    {product.imageUrl ? (
        <img
            src={`${import.meta.env.VITE_API_BASE_URL}${product.imageUrl}`}
            alt={product.name}
            className="product-thumbnail"
        />
    ) : (
        <span>بدون تصویر</span>
    )}
</td>
            <td>{product.name}</td>
            <td>{product.price.toLocaleString("fa-IR")} تومان</td>
            <td>{product.stock.toLocaleString("fa-IR")}</td>
            <td>{product.description || "-"}</td>
            <td>
                <button
                    className="details-button"
                    onClick={() => onView(product.id)}
                >
                    جزئیات
                </button>

                <button
                    className="edit-button"
                    onClick={() => onEdit(product)}
                >
                    ویرایش
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(product.id)}
                >
                    حذف
                </button>
            </td>
        </tr>
    );
}

export default ProductRow;
