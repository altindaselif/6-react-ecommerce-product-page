import styles from "./ImageGallery.module.css";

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

function ImageGallery({
  activeImgId,
  setActiveImgId,
  onNextImg,
  onPrevImg,
  setIsLightboxOpen,
}) {
  return (
    <section className={styles.galleryContainer}>
      <div className={styles.mainImgContainer}>
        <button
          className={styles.mainImgPreviousButton}
          type="button"
          aria-label="Previous Image"
          onClick={onPrevImg}
        >
          <svg
            className={styles.mainImgArrowIcon}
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

        <div
          className={styles.imgSliderTrack}
          style={{
            transform: `translateX(-${((activeImgId - 1) * 100) / productImages.length}%)`,
          }}
        >
          {productImages.map((mainImg) => (
            <img
              key={mainImg.id}
              className={`${styles.mainImg} ${mainImg.id === activeImgId ? styles.active : ""}`}
              src={mainImg.main}
              alt={`Product ${mainImg.id}`}
              onClick={() => window.innerWidth > 768 && setIsLightboxOpen(true)}
            />
          ))}
        </div>

        <button
          className={styles.mainImgNextButton}
          type="button"
          aria-label="Next Image"
          onClick={onNextImg}
        >
          <svg
            className={styles.mainImgArrowIcon}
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

      <div className={styles.sideImgsContainer}>
        {productImages.map((thumbImg) => (
          <button
            key={thumbImg.id}
            className={`${styles.sideImgButton} ${thumbImg.id === activeImgId ? styles.active : ""} `}
            type="button"
            aria-label={`Thumbnail ${thumbImg.id}`}
            onClick={() => setActiveImgId(thumbImg.id)}
          >
            <img
              className={styles.sideImg}
              src={thumbImg.thumb}
              alt={`Thumbnail ${thumbImg.id}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export default ImageGallery;
