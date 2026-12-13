
function Sidebar({ activePage, onNavigate }) {
    return (
        <aside className="sidebar">
            <h3>منوی اصلی</h3>

            <ul>
                <li
                    className={activePage === "dashboard" ? "active" : ""}
                    onClick={() => onNavigate("dashboard")}
                >
                    داشبورد
                </li>

                <li
                    className={activePage === "products" ? "active" : ""}
                    onClick={() => onNavigate("products")}
                >
                    محصولات
                </li>

                <li>دسته‌بندی‌ها</li>
                <li>سفارش‌ها</li>
                <li>مشتریان</li>
                <li>تنظیمات</li>
            </ul>
        </aside>
    );
}

export default Sidebar;
