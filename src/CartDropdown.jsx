import styles from "./CartDropdown.module.css";

function CartDropdown({ cartItem, setCartItem }) {
  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.dropdownHeader}>
        <h3 className={styles.dropdownTitle}>Cart</h3>
      </div>
      <div className={styles.dropdownMain}>
        {cartItem === 0 ? (
          <div className={styles.dropdownEmptyContainer}>
            <p className={styles.dropdownEmptyText}>Your cart is empty.</p>
          </div>
        ) : (
          <div className={styles.dropdownFullContainer}>
            <div className={styles.dropdownItem}>
              <img
                className={styles.itemImg}
                src="./images/image-product-1-thumbnail.jpg"
                alt="Product Image"
              />
              <div className={styles.itemDetails}>
                <p className={styles.itemName}>Fall Limited Edition Sneakers</p>
                <p className={styles.itemPrice}>
                  $125.00 x <span className={styles.itemCount}>{cartItem}</span>
                  <strong className={styles.itemPriceTotal}>
                    ${(125 * cartItem).toFixed(2)}
                  </strong>
                </p>
              </div>
              <button
                className={styles.itemDeleteButton}
                type="button"
                aria-label="Remove Item from Cart"
                onClick={() => setCartItem(0)}
              >
                <img
                  className={styles.itemDeleteImg}
                  src="./images/icon-delete.svg"
                  alt="Delete Icon"
                />
              </button>
            </div>
            <button
              className={styles.itemCheckoutButton}
              type="button"
              aria-label="Checkout"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDropdown;
