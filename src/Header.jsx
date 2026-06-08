import styles from "./Header.module.css";
import Navbar from "./Navbar";
import CartDropdown from "./CartDropdown";
import { useState, useEffect } from "react";

function Header({ cartItem, setCartItem, isCartOpen, setIsCartOpen }) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    if (isMobileNavOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [isMobileNavOpen]);

  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerLogoContainer}>
        <button
          className={styles.headerMenuOpenButton}
          type="button"
          aria-label="Open Menu"
          onClick={() => setIsMobileNavOpen(true)}
        >
          <img
            className={styles.headerMenuOpenIcon}
            src="./images/icon-menu.svg"
            alt="Menu Open Icon"
          />
        </button>
        <img
          className={styles.headerImg}
          src="./images/logo.svg"
          alt="Website Logo"
        />
      </div>
      <Navbar
        isMobileNavOpen={isMobileNavOpen}
        setIsMobileNavOpen={setIsMobileNavOpen}
      />
      <div className={styles.headerPersonal}>
        <button
          className={styles.headerCartButton}
          type="button"
          aria-label="View Cart"
          onClick={() => setIsCartOpen(!isCartOpen)}
        >
          <img
            className={styles.headerCartIcon}
            src="./images/icon-cart.svg"
            alt="Cart Icon"
          />
          {cartItem > 0 && (
            <span className={styles.headerCartCount}>{cartItem}</span>
          )}
        </button>
        <button
          className={styles.headerProfileButton}
          type="button"
          aria-label="View Profile"
        >
          <img
            className={styles.headerProfileImg}
            src="./images/image-avatar.png"
            alt="Profile Picture"
          />
        </button>
        {isCartOpen && (
          <CartDropdown cartItem={cartItem} setCartItem={setCartItem} />
        )}
      </div>
    </header>
  );
}

export default Header;
