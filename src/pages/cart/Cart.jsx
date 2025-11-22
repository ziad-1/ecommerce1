import { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import "./cart.css";
import PageTransition from "../../components/PageTransition";

export default function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);
  console.log(cartItems);
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  return (
    <PageTransition>
      <div className="checkout">
        <div className="orders_summary">
          <h1>orders summary</h1>
          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your Cart Is Empty</p>
            ) : (
              cartItems.map((item, index) => (
                <div className="item_cart" key={index}>
                  <div className="img_name">
                    <div className="img_item">
                      <img src={item.images[0]} alt="" />
                    </div>
                    <div className="content">
                      <h4>{item.title}</h4>
                      <p className="price_item">${item.price}</p>
                      <div className="quantity_control">
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <span className="qty">{item.quantity}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                      </div>
                    </div>
                  </div>
                  <button
                    className="del_item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="bottom_summary">
            <div className="shop_table">
              <p>total :</p>
              <span className="total_checkout">{total.toFixed(2)}</span>
            </div>
            <div className="button_div">
              <button type="submit">Place Order</button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
