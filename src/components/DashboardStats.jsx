import { useSelector } from 'react-redux';
import { selectSalesMetrics } from '../store/slices/salesSlice';

export default function DashboardStats() {
  const { totalSales, totalRevenue, avgOrderValue } = useSelector(selectSalesMetrics);
  const { items, total } = useSelector((state) => state.cart);

  return (
    <div className="panel stats-panel">
      <div className="panel-content">
        <div className="panel-title-group">
          <div>
            <h2>Performance</h2>
            <p>Live sales metrics and cart insights.</p>
          </div>
          <span className="panel-badge">Dashboard</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Completed orders</p>
            <p className="stat-value">{totalSales}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Revenue earned</p>
            <p className="stat-value">${totalRevenue.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Avg order value</p>
            <p className="stat-value">${avgOrderValue.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-summary">
          <p className="stat-label">Cart snapshot</p>
          <p className="stat-value">{items.length} product{items.length === 1 ? '' : 's'} in cart</p>
          <p>Current cart total is ${total.toFixed(2)}. Keep the checkout process seamless and fast.</p>
        </div>
      </div>
    </div>
  );
}
