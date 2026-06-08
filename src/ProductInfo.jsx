import styles from "./ProductInfo.module.css";

function ProductInfo() {
  return (
    <div>
      <span className={styles.detailsSpan}>Sneaker Company</span>
      <h1 className={styles.detailsTitle}>Fall Limited Edition Sneakers</h1>
      <p className={styles.detailsText}>
        These low-profile sneakers are your perfect casual wear companion.
        Featuring a durable rubber outer sole, they’ll withstand everything the
        weather can offer.
      </p>
      <div className={styles.priceContainer}>
        <div className={styles.priceNewContainer}>
          <p className={styles.priceNew}>$125.00</p>
          <p className={styles.priceDiscount}>50%</p>
        </div>
        <p className={styles.priceOld}>$250.00</p>
      </div>
    </div>
  );
}

export default ProductInfo;
