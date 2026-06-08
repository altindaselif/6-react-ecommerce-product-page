import styles from "./Navbar.module.css";

const menuItems = ["Collections", "Men", "Women", "About", "Contact"];

function Navbar({ isMobileNavOpen, setIsMobileNavOpen }) {
  return (
    <>
      <div
        className={`${styles.overlay} ${isMobileNavOpen ? styles.active : ""}`}
        onClick={() => setIsMobileNavOpen(false)}
      ></div>

      <nav
        className={`${styles.headerNavbar} ${isMobileNavOpen ? styles.active : ""}`}
        aria-label="Main Menu"
      >
        <button
          className={styles.navbarMenuCloseButton}
          type="button"
          aria-label="Close Menu"
          onClick={() => setIsMobileNavOpen(false)}
        >
          <img
            className={styles.headerMenuCloseIcon}
            src="./images/icon-close.svg"
            alt="Menu Close Icon"
          />
        </button>
        <ul className={styles.navbarList}>
          {menuItems.map((item) => (
            <li key={item}>
              <a className={styles.navbarLink} href="#">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
