
import { useState } from "react";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";

function App() {
    const [activePage, setActivePage] = useState("dashboard");

    const renderPage = () => {
        switch (activePage) {
            case "dashboard":
                return <DashboardPage />;

            case "products":
                return <ProductsPage />;

            default:
                return <DashboardPage />;
        }
    };

    return (
        <div className="app">
            <Header />

            <div className="main-layout">
                <Sidebar
                    activePage={activePage}
                    onNavigate={setActivePage}
                />

                <main className="main-content">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}

export default App;
