function RecentProducts({ products }) {
    return (
        <div className="recent-products">
            <h3 className="section-title">
                آخرین محصولات ثبت‌شده
            </h3>

            {products.length === 0 ? (
                <p className="empty-message">
                    محصولی برای نمایش وجود ندارد.
                </p>
            ) : (
                <div className="table-container">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>نام محصول</th>
                                <th>قیمت</th>
                                <th>موجودی</th>
                                <th>وضعیت</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>

                                    <td>
                                        {Number(product.price).toLocaleString("fa-IR")} تومان
                                    </td>

                                    <td>{product.stock.toLocaleString("fa-IR")}</td>

                                    <td>
                                        {product.stock > 0 ? (
                                            <span className="stock-available">
                                                موجود
                                            </span>
                                        ) : (
                                            <span className="stock-unavailable">
                                                ناموجود
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default RecentProducts;