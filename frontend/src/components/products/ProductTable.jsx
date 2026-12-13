import ProductRow from "./ProductRow";

function ProductTable({ products, onDelete, onEdit, onView }) {
    if (products.length === 0) {
        return (
            <div className="empty-state">
                محصولی برای نمایش وجود ندارد.
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="product-table">
                <thead>
                    <tr>
                        <th>شناسه</th>
                        <th>تصویر</th>
                        <th>نام محصول</th>
                        <th>قیمت</th>
                        <th>موجودی</th>
                        <th>توضیحات</th>
                        <th>عملیات</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(product => (
                        <ProductRow
                            key={product.id}
                            product={product}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            onView={onView}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductTable;
