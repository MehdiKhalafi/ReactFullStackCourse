import { useEffect, useState } from "react";
import dashboardService from "../services/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import RecentProducts from "../components/dashboard/RecentProducts";
import getErrorMessage from "../utils/errorHandler";

function DashboardPage() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const loadDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await dashboardService.getDashboard(
                    controller.signal
                );

                setDashboard(data);
            } catch (err) {
                if (err.name !== "CanceledError") {
                    setError(getErrorMessage(err));
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadDashboard();

        return () => controller.abort();
    }, []);

    if (loading) {
        return <div className="dashboard-message">در حال دریافت اطلاعات داشبورد...</div>;
    }

    if (error) {
        return (
            <div className="dashboard-error">
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>
                    تلاش مجدد
                </button>
            </div>
        );
    }

    if (!dashboard) {
        return null;
    }

    const stockPercentage =
        dashboard.totalProducts === 0
            ? 0
            : (dashboard.availableProducts / dashboard.totalProducts) * 100;

    return (
        <div className="dashboard-page">
            <div className="dashboard-heading">
                <h2>داشبورد مدیریت فروشگاه</h2>
                <p>نمای کلی وضعیت محصولات و موجودی فروشگاه</p>
            </div>

            <div className="dashboard-stats">
                <StatCard
                    title="کل محصولات"
                    value={dashboard.totalProducts.toLocaleString("fa-IR")}
                    description="تعداد کل محصولات ثبت‌شده"
                    icon="📦"
                />

                <StatCard
                    title="محصولات موجود"
                    value={dashboard.availableProducts.toLocaleString("fa-IR")}
                    description="محصولات دارای موجودی"
                    icon="✅"
                />

                <StatCard
                    title="محصولات ناموجود"
                    value={dashboard.unavailableProducts.toLocaleString("fa-IR")}
                    description="محصولات بدون موجودی"
                    icon="⚠️"
                />

                <StatCard
                    title="ارزش کل موجودی"
                    value={`${dashboard.totalInventoryValue.toLocaleString("fa-IR")} تومان`}
                    description="مجموع قیمت ضربدر تعداد موجودی"
                    icon="💰"
                />
            </div>

            <div className="dashboard-panel">
                <h3 className="section-title">وضعیت موجودی محصولات</h3>

                <div className="stock-summary">
                    <span>محصولات موجود: {dashboard.availableProducts}</span>
                    <span>محصولات ناموجود: {dashboard.unavailableProducts}</span>
                </div>

                <div className="stock-bar">
                    <div
                        className="stock-bar-available"
                        style={{ width: `${stockPercentage}%` }}
                    />
                </div>

                <p className="stock-percentage">
                    {stockPercentage.toFixed(1)}٪ از محصولات دارای موجودی هستند.
                </p>
            </div>

            <RecentProducts products={dashboard.recentProducts} />
        </div>
    );
}

export default DashboardPage;