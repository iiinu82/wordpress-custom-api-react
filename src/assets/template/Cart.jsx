import React from "react";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

function Cart({ cartItems, setCartItems }) {
  const navigate = useNavigate();
  const totalQuantity = cartItems.reduce((total, cartItem) => {
    return total + cartItem.quantity;
  }, 0);

  const subtotal = cartItems.reduce((total, cartItem) => {
    return total + cartItem.price * cartItem.quantity;
  }, 0);

  const handleDelete = (id) => {
    setCartItems(cartItems.filter((cartItem) => cartItem.id !== id));
  };

  const handleSendItem = () => {
    const orderData = {
      items: cartItems.map((cartItem) => {
        return {
          id: cartItem.id,
          title: cartItem.title,
          quantity: cartItem.quantity,
        };
      }),
    };

    alert(JSON.stringify(orderData));
  };

  return (
    <>
      <button
        type="button"
        className="back-button"
        onClick={() => navigate(-1)}
      >
        前のページに戻る
      </button>

      <div class="cart">
        <h1>ショッピングカート</h1>
        <div className="cart-items">
          {cartItems &&
            cartItems.map((cartItem) => {
              return (
                <div className="cart-item" key={cartItem.id}>
                  <img className="cart-image" src={cartItem.image} />
                  <div className="right-area">
                    <div className="cart-title">{cartItem.title}</div>
                    <div className="bottom-area">
                      <div className="cart-price">{cartItem.price}円　✕</div>
                      <div className="cart-quantity">{cartItem.quantity}個</div>
                      <div className="price">
                        {cartItem.price * cartItem.quantity}円
                      </div>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(cartItem.id)}
                      >
                        削除
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
        <div className="cart-summary">
          <p>
            小計（{totalQuantity} 個の商品）（税込）：
            <span className="bold">￥{subtotal.toLocaleString()}</span>
          </p>
        </div>
      </div>
      <div className="btn-area">
        <button className="send-btn" onClick={handleSendItem}>
          購入手続きに進む
        </button>{" "}
        <p>※このボタンをクリックするとアラートでカートの内容が表示されます。</p>
      </div>
    </>
  );
}

export default Cart;
