import { formatPrice } from '../../data/siteData'

function CartPanel({ cart, cartCount, cartTotal, open, onClose, onChangeQty, onRemove, onCheckout }) {
  return (
    <aside className={`cart-panel ${open ? 'open' : ''}`}>
      <div className="cart-head">
        <div className="cart-title">Savat {cartCount ? <span>({cartCount} ta)</span> : null}</div>
        <button type="button" className="cart-close" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="cart-items">
        {!cart.length ? (
          <div className="cart-empty">
            <div className="cart-empty-title">Savat bo'sh</div>
            <div className="cart-empty-text">Mahsulot qo'shing</div>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" loading="lazy" />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-dims">{item.dims}</div>
                <div className="cart-qty">
                  <button type="button" onClick={() => onChangeQty(item.id, -1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => onChangeQty(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-side">
                <div className="cart-item-price">{formatPrice(item.price * item.qty)}</div>
                <button type="button" className="cart-delete" onClick={() => onRemove(item.id)}>
                  O'chirish
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {!!cart.length && (
        <div className="cart-foot">
          <div className="cart-total">
            <span>Jami:</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
          <button type="button" className="checkout-btn" onClick={onCheckout}>
            Buyurtma berish
          </button>
          <div className="cart-note">Toshkent bo'yicha bepul yetkazib berish</div>
        </div>
      )}
    </aside>
  )
}

export default CartPanel


