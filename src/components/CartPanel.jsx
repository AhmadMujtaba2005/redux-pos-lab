import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { updateStock, restock } from '../store/slices/inventorySlice';

export default function CartPanel() {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const inventory = useSelector((state) => state.inventory);

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;
    const delta = newQuantity - item.quantity;
    if (delta === 0) return;

    if (delta > 0) {
      const inventoryItem = inventory.find((product) => product.id === item.id);
      if (!inventoryItem || inventoryItem.stock < delta) {
        return alert('Not enough stock available.');
      }
      dispatch(updateStock({ id: item.id, quantity: delta }));
    } else {
      dispatch(restock({ id: item.id, quantity: -delta }));
    }

    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }));
  };

  const handleRemoveItem = (item) => {
    dispatch(restock({ id: item.id, quantity: item.quantity }));
    dispatch(removeItem(item.id));
  };

  const handleClearCart = () => {
    items.forEach((item) => {
      dispatch(restock({ id: item.id, quantity: item.quantity }));
    });
    dispatch(clearCart());
  };

  return (
    <div className="panel cart-panel">
      <div className="panel-content">
        <div className="panel-title-group">
          <div>
            <h2>Current Sale</h2>
            <p>Build a quick order and manage quantities in real time.</p>
          </div>
        </div>

        <div className="cart-list">
          {items.length === 0 ? (
            <div className="cart-empty">Cart is empty</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-header">
                  <div>
                    <p className="item-name">{item.name}</p>
                    <p className="item-meta">${item.price} × {item.quantity}</p>
                  </div>
                  <div className="qty-group">
                    <button
                      onClick={() => handleQuantityChange(item, item.quantity - 1)}
                      className="button button-secondary button-small"
                    >
                      -
                    </button>
                    <button
                      onClick={() => handleQuantityChange(item, item.quantity + 1)}
                      className="button button-secondary button-small"
                    >
                      +
                    </button>
                    <button
                      onClick={() => handleRemoveItem(item)}
                      className="button button-danger button-small"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-actions">
          <div className="cart-total">Total ${total.toFixed(2)}</div>
          <button onClick={() => dispatch(clearCart())} className="button button-secondary">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
