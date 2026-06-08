import styles from "./Lightbox.module.css";

const productImages = [
  {
    id: 1,
    main: "./images/image-product-1.jpg",
    thumb: "./images/image-product-1-thumbnail.jpg",
  },
  {
    id: 2,
    main: "./images/image-product-2.jpg",
    thumb: "./images/image-product-2-thumbnail.jpg",
  },
  {
    id: 3,
    main: "./images/image-product-3.jpg",
    thumb: "./images/image-product-3-thumbnail.jpg",
  },
  {
    id: 4,
    main: "./images/image-product-4.jpg",
    thumb: "./images/image-product-4-thumbnail.jpg",
  },
];

function Lightbox({
  activeImgId,
  setActiveImgId,
  onNextImg,
  onPrevImg,
  setIsLightboxOpen,
}) {
  return (
    <div className={`${styles.lightboxOverlay}`}>
      <div className={styles.lightboxContainer}>
        <button
          className={styles.lightboxCloseButton}
          type="button"
          aria-label="Close Lightbox"
          onClick={() => setIsLightboxOpen(false)}
        >
          <svg
            className={styles.lightboxCloseIcon}
            width="14"
            height="15"
            viewBox="0 0 14 15"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z"
              fillRule="evenodd"
            />
          </svg>
        </button>

        <div className={styles.lightboxMainImgContainer}>
          <button
            className={styles.lightboxPreviousButton}
            type="button"
            aria-label="Previous Image"
            onClick={onPrevImg}
          >
            <svg
              className={styles.lightboxArrowIcon}
              width="12"
              height="18"
              viewBox="0 0 12 18"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M11 1 3 9l8 8"
                strokeWidth="3"
                fill="none"
                fillRule="evenodd"
              />
            </svg>
          </button>

          {productImages.map((mainImg) => (
            <img
              key={mainImg.id}
              className={`${styles.lightboxMainImg} ${mainImg.id === activeImgId ? styles.active : ""}`}
              src={mainImg.main}
              alt={`Product ${mainImg.id}`}
            />
          ))}

          <button
            className={styles.lightboxNextButton}
            type="button"
            aria-label="Next Image"
            onClick={onNextImg}
          >
            <svg
              className={styles.lightboxArrowIcon}
              width="13"
              height="18"
              viewBox="0 0 13 18"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="m2 1 8 8-8 8"
                strokeWidth="3"
                fill="none"
                fillRule="evenodd"
              />
            </svg>
          </button>
        </div>

        <div className={styles.lightboxSideImgsContainer}>
          {productImages.map((thumbImg) => (
            <button
              key={thumbImg.id}
              className={`${styles.lightboxSideImgButton} ${thumbImg.id === activeImgId ? styles.active : ""} `}
              type="button"
              aria-label={`Thumbnail ${thumbImg.id}`}
              onClick={() => setActiveImgId(thumbImg.id)}
            >
              <img
                className={styles.lightboxSideImg}
                src={thumbImg.thumb}
                alt={`Thumbnail ${thumbImg.id}`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Lightbox;
