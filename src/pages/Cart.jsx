import { useLocation, useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {

  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const total = cart.reduce((sum,item)=> sum + item.price * item.qty ,0);

  function handlePlaceOrder(){
    navigate("/status", { state: { cart, total } });
  }

  return (

    <div className="cart-container">

      <div className="cart-content">

        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            <ul className="cart-items">

              {cart.map(item => (

                <li key={item.id}>

                  <span>{item.name}</span>

                  <span>
                    ₹{item.price} × {item.qty}
                  </span>

                  <span>
                    ₹{item.price * item.qty}
                  </span>

                </li>

              ))}

            </ul>

            <h3 className="cart-total">
              Total: ₹{total}
            </h3>

            <div className="button-wrapper">

              <button
                className="place-order-btn"
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>

            </div>

          </>
        )}

      </div>

    </div>
  );
}