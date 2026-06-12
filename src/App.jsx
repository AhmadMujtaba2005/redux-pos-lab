import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductGrid from './components/ProductGrid';
import CartPanel from './components/CartPanel';
import SalesLog from './components/SalesLog';
import DashboardStats from './components/DashboardStats';
import { calculateTotal } from './store/slices/cartSlice';

export default function App() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const products = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(calculateTotal());
  }, [items, dispatch]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockItems = products.filter((product) => product.stock <= 5).length;

  return (
    <div className="app-shell">
      <header className="hero-banner">
        <div className="hero-banner-inner">
          <p className="eyebrow">Point of Sale</p>
          <h1 className="hero-title">A modern inventory and checkout experience for retailers.</h1>
          <p className="hero-copy">
            Track products, manage live cart flows, and review sales performance with a polished, glassmorphism-inspired dashboard.
          </p>
        </div>

        <div className="header-stats">
          <div className="header-stat">
            <span>Active cart items</span>
            <strong>{totalItems}</strong>
          </div>
          <div className="header-stat">
            <span>Low stock alerts</span>
            <strong>{lowStockItems}</strong>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="main-column">
          <ProductGrid />
          <SalesLog />
        </div>

        <aside className="side-column">
          <CartPanel />
          <DashboardStats />
        </aside>
      </div>
    </div>
  );
}
