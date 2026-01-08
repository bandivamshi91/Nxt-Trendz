import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalAmount = cartList.reduce(
        (acc, each) => acc + each.price * each.quantity,
        0,
      )
      const totalItems = cartList.reduce((acc, each) => acc + each.quantity, 0)

      return (
        <div className="cart-summary-container">
          <h1 className="order-total">
            Order Total:{' '}
            <span className="total-amount">Rs {totalAmount}/-</span>
          </h1>
          <p className="total-items">{totalItems} items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
