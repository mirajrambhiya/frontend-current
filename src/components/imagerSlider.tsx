import { useState, useEffect } from "react";

const banner1 = "/assets/banner1.jpg";
const banner2 = "/assets/banner2.jpg";
const banner3 = "/assets/banner3.jpg";
const banner4 = "/assets/banner4.png";
const banner5 = "/assets/banner5.png";
const banner6 = "/assets/banner6.png";

const IMAGES = [banner1, banner2, banner3, banner4, banner5, banner6];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full overflow-hidden bg-white mt-[18.62px]">
      {/* Navigation Dots */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
        {IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-green-600 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slider Container */}
      <div className="relative h-[200px] md:h-[400px] flex items-center justify-center w-full">
        <div className="flex items-center justify-center gap-0 md:gap-8 w-full">
          {IMAGES.map((src, index) => {
            const position = index - currentIndex;
            const isCenter = position === 0;
            const isLeft =
              position === -1 ||
              (currentIndex === 0 && index === IMAGES.length - 1);
            const isRight =
              position === 1 ||
              (currentIndex === IMAGES.length - 1 && index === 0);

            // On mobile, only render center. On desktop, render left/right.
            // Actually, to keep logic simple, we can render all but use CSS to hide/position.
            if (!isCenter && !isLeft && !isRight) return null;

            return (
              <div
                key={index}
                className={`absolute transition-all duration-700 ease-in-out ${
                  isCenter
                    ? "z-10 opacity-100 scale-100 translate-x-0"
                    : isLeft
                      ? "z-0 opacity-0 md:opacity-100 blur-[3px] scale-100 translate-x-[-100%] md:-translate-x-[1250px]"
                      : "z-0 opacity-0 md:opacity-100 blur-[3px] scale-100 translate-x-[100%] md:translate-x-[1250px]"
                }`}
              >
                <div
                  className={`w-[90vw] md:w-[1200px] h-[200px] md:h-[400px] shrink-0 ${!isCenter ? "md:w-[300px]" : ""}`}
                >
                  <img
                    src={src}
                    alt={`Gallery ${index}`}
                    className="w-full h-full rounded-xl md:rounded-2xl object-cover shadow-lg"
                  />
                  {!isCenter && (
                    <div className="absolute inset-0 rounded-2xl hidden md:block" />
                  )}
                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-white via-white/20 to-transparent pointer-events-none rounded-b-xl md:rounded-b-2xl" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
