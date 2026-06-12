import { useDispatch, useSelector } from 'react-redux';
import { completeSale } from '../store/slices/salesSlice';
import { clearCart } from '../store/slices/cartSlice';
import { selectSalesMetrics } from '../store/slices/salesSlice';

export default function SalesLog() {
  const dispatch = useDispatch();
  const { history, loading, error, totalRevenue } = useSelector((state) => state.sales);
  const metrics = useSelector(selectSalesMetrics);

  const handleSale = async () => {
    const result = await dispatch(completeSale());
    if (completeSale.fulfilled.match(result)) {
      dispatch(clearCart());
    }
  };

  return (
    <div className="panel sales-panel">
      <div className="panel-content">
        <div className="sales-header">
          <div>
            <h2>Sales History</h2>
            <p className="sales-description">Review recent transactions and finalize orders with one click.</p>
          </div>
          <div className="sales-meta">
            <p>Total Revenue</p>
            <strong>${totalRevenue.toFixed(2)}</strong>
          </div>
        </div>

        <button onClick={handleSale} disabled={loading} className="button button-primary sales-action">
          {loading ? 'Processing...' : '✅ Complete Sale'}
        </button>

        {error && <p className="error-banner">⚠️ {error}</p>}

        <div className="sales-log-list">
          {history.length === 0 ? (
            <div className="cart-empty">No sales yet</div>
          ) : (
            history.map((sale) => (
              <div key={sale.id} className="sale-entry">
                <p className="sale-order">Order #{sale.id} • {new Date(sale.timestamp).toLocaleTimeString()}</p>
                <p className="sale-info">{sale.items.length} item(s) • ${sale.total.toFixed(2)}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
