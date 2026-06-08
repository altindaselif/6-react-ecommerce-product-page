import Header from "./Header";
import ImageGallery from "./ImageGallery";
import ProductInfo from "./ProductInfo";
import AddToCart from "./AddToCart";
import Lightbox from "./Lightbox";
import styles from "./App.module.css";
import { useState, useEffect } from "react";

function App() {
  const [cartItem, setCartItem] = useState(0);
  const [activeImgId, setActiveImgId] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const totalImages = 4;

  useEffect(() => {
    if (isLightboxOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [isLightboxOpen]);

  function handleNext() {
    setActiveImgId(activeImgId === totalImages ? 1 : activeImgId + 1);
  }

  function handlePrev() {
    setActiveImgId(activeImgId === 1 ? totalImages : activeImgId - 1);
  }

  return (
    <>
      <div className={styles.pageContainer}>
        <Header
          cartItem={cartItem}
          setCartItem={setCartItem}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
        />
        <main className={styles.mainContainer}>
          <ImageGallery
            activeImgId={activeImgId}
            setActiveImgId={setActiveImgId}
            onNextImg={handleNext}
            onPrevImg={handlePrev}
            setIsLightboxOpen={setIsLightboxOpen}
          />
          <section className={styles.detailsContainer}>
            <ProductInfo />
            <AddToCart
              setCartItem={setCartItem}
              setIsCartOpen={setIsCartOpen}
            />
          </section>
        </main>
      </div>
      {isLightboxOpen && (
        <Lightbox
          activeImgId={activeImgId}
          setActiveImgId={setActiveImgId}
          onNextImg={handleNext}
          onPrevImg={handlePrev}
          setIsLightboxOpen={setIsLightboxOpen}
        />
      )}
    </>
  );
}

export default App;
