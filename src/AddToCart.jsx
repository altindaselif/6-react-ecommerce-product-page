import { useState } from "react";
import styles from "./AddToCart.module.css";

function AddToCart({ setCartItem, setIsCartOpen }) {
  const [amount, setAmount] = useState(0);

  function handleUpdateAmount(newAmount) {
    if (newAmount < 0) return;
    setAmount(newAmount);
  }

  return (
    <div className={styles.buttonsContainer}>
      <div className={styles.amountContainer}>
        <button
          className={styles.minusButton}
          type="button"
          aria-label="Decrease Quantity"
          onClick={() => handleUpdateAmount(amount - 1)}
        >
          <img
            className={styles.buttonIcon}
            src="./images/icon-minus.svg"
            alt="Minus Icon"
          />
        </button>
        <p className={styles.amountInfo}>{amount}</p>
        <button
          className={styles.plusButton}
          type="button"
          aria-label="Increase Quantity"
          onClick={() => handleUpdateAmount(amount + 1)}
        >
          <img
            className={styles.buttonIcon}
            src="./images/icon-plus.svg"
            alt="Plus Icon"
          />
        </button>
      </div>
      <button
        className={styles.addCartButton}
        type="button"
        aria-label="Add to Cart"
        onClick={() => {
          setCartItem(amount);
          if (amount > 0) setIsCartOpen(true);
        }}
      >
        <img
          className={styles.addCartIcon}
          src="./images/icon-cart.svg"
          alt="Cart Icon"
        />
        <span className={styles.addCartText}>Add to cart</span>
      </button>
    </div>
  );
}

export default AddToCart;
