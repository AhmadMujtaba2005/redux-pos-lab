import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/slices/cartSlice';
import { updateStock } from '../store/slices/inventorySlice';

export default function ProductGrid() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.inventory);

  const handleAdd = (product) => {
    if (product.stock <= 0) return alert('Out of stock!');
    dispatch(addItem(product));
    dispatch(updateStock({ id: product.id, quantity: 1 }));
  };

  return (
    <div className="panel product-grid-panel">
      <div className="panel-content">
        <div className="panel-title-group">
          <div>
            <h2>Inventory</h2>
            <p>Available products and real-time stock levels.</p>
          </div>
          <span className="panel-badge">{products.length} items</span>
        </div>

        <div className="product-grid">
          {products.map((item) => (
            <article key={item.id} className={`product-card ${item.stock <= 5 ? 'low-stock' : ''}`}>
              <div className="product-card-header">
                <div>
                  <strong>{item.name}</strong>
                  <p className="price">${item.price.toFixed(2)}</p>
                </div>
                <span className="stock-pill">{item.stock} left</span>
              </div>

              <button
                onClick={() => handleAdd(item)}
                disabled={item.stock <= 0}
                className="button button-primary"
              >
                {item.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
