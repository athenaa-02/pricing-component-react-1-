import React, { useEffect } from "react";
import { useState } from "react";

const images = ["/image1.jpg", "/image2.avif", "/image3.avif", "/image4.avif"];

function ImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 7000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleNext = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <>
      <div className="flex">
        <button onClick={handlePrev}>⇦</button>
        <img src={images[current]} className="w-50 h-80" alt="" />
        <button onClick={handleNext}>➩</button>
      </div>
    </>
  );
}

export default ImageSlider;
