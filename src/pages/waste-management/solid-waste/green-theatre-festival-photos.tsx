import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import GalleryCard from "../../../components/GalleryCard";
import standingorders from "/assets/standingorders.svg";
import { usePdfs } from "../../../components/PdfDisplay";

const GreenTheatreFestivalPhotos = () => {
  const { pdfs } = usePdfs(
    "/waste-management/solid-waste/green-theatre-festival-photos"
  );
  const photoItems = pdfs.map((pdf, i) => ({
    id: i,
    images: [pdf.azureUrl],
    title: pdf.name || pdf.originalName || `Photo ${i + 1}`,
    date: "",
  }));

  const [selectedPhoto, setSelectedPhoto] = useState<{
    images: string[];
    title: string;
  } | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openSlideshow = (item: { images: string[]; title: string }) => {
    setSelectedPhoto(item);
    setCurrentIndex(0);
  };
  const handleNext = () => {
    if (!selectedPhoto) return;
    setCurrentIndex((prev) => (prev + 1) % selectedPhoto.images.length);
  };
  const handlePrev = () => {
    if (!selectedPhoto) return;
    setCurrentIndex(
      (prev) =>
        (prev - 1 + selectedPhoto.images.length) % selectedPhoto.images.length
    );
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const timer = setTimeout(handleNext, 4000);
    return () => clearTimeout(timer);
  }, [currentIndex, selectedPhoto]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-family-helvetica text-[#333333]">
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[24px] md:rounded-t-[48px] overflow-hidden">
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${standingorders})` }}
            />
            <div
              className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
              style={{
                backgroundImage: `url(${standingorders})`,
                maskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-30px]">
              <h1 className="text-[28px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-none mb-8">
                Green Theatre Festival - Photos
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {photoItems.length === 0 ? (
            <div className="flex items-center justify-center min-h-[200px] text-gray-400 italic">
              Content will be available soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {photoItems.map((item) => (
                <GalleryCard
                  key={item.id}
                  images={item.images}
                  title={item.title}
                  date={item.date}
                  onClick={() => openSlideshow(item)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-8 right-8 p-3 text-white bg-white/10 hover:bg-white/20 rounded-full transition-all z-[1001] cursor-pointer shadow-lg border border-white/10"
          >
            <X className="w-8 h-8 md:w-10 md:h-10" />
          </button>
          <div
            className="flex items-center justify-center gap-2 max-h-[90vh] w-full max-w-7xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handlePrev}
              className="cursor-pointer p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all flex-shrink-0"
            >
              <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
            </button>
            <div className="relative shrink-0 flex items-center justify-center">
              <img
                src={selectedPhoto.images[currentIndex]}
                alt="Slide"
                className="max-h-[85vh] max-w-[calc(100vw-140px)] object-contain rounded-lg shadow-2xl select-none"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/90 font-medium bg-black/60 px-4 py-1 rounded-full backdrop-blur-sm z-10 pointer-events-none">
                {currentIndex + 1} / {selectedPhoto.images.length}
              </div>
            </div>
            <button
              onClick={handleNext}
              className="cursor-pointer p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all flex-shrink-0"
            >
              <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GreenTheatreFestivalPhotos;
