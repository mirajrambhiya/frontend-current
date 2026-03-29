import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X, Loader2 } from "lucide-react";

interface GalleryEvent {
  id: number;
  title: string;
  eventDate: string;
  category: string;
  description: string;
  coverImageUrl: string;
}

interface GalleryPhoto {
  id: number;
  azureUrl: string;
  originalName: string;
  description: string;
}

interface Story {
  id: number;
  date: string;
  imageUrl: string;
  title: string;
}

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

const StoriesSection: React.FC = () => {
  // We keep the middle one active by default (index 4 for 9 items)
  const [activeIndex, setActiveIndex] = useState(4);
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Data states
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoadingStories, setIsLoadingStories] = useState(true);

  // Slideshow states
  const [slideshowPhotos, setSlideshowPhotos] = useState<GalleryPhoto[]>([]);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    // Initial check
    if (typeof window !== "undefined") {
      checkMobile();
      window.addEventListener("resize", checkMobile);
    }
    return () => {
      if (typeof window !== "undefined")
        window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Fetch stories (events)
  useEffect(() => {
    const fetchStories = async () => {
      setIsLoadingStories(true);
      try {
        // Fetch current events only, sorted by createdAt desc on the backend
        const response = await fetch(
          `${CMS_BACKEND_URL}/gallery/events?category=current`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch stories");
        }
        const data: GalleryEvent[] = await response.json();

        // For each event without a coverImageUrl, fetch the first photo
        const eventsWithCovers = await Promise.all(
          data.slice(0, 9).map(async (event) => {
            let imageUrl = event.coverImageUrl;
            if (!imageUrl) {
              try {
                const photosResponse = await fetch(
                  `${CMS_BACKEND_URL}/gallery/photos?eventId=${event.id}`
                );
                if (photosResponse.ok) {
                  const photos: GalleryPhoto[] = await photosResponse.json();
                  if (photos.length > 0) {
                    // Use the first uploaded photo (last in desc order array)
                    imageUrl = photos[photos.length - 1].azureUrl;
                  }
                }
              } catch (err) {
                console.error("Error fetching first photo for event:", err);
              }
            }
            return {
              id: event.id,
              date: new Date(event.eventDate).getFullYear().toString(),
              imageUrl: imageUrl,
              title: event.title,
            };
          })
        );

        setStories(eventsWithCovers);
        // Adjust active index if we have fewer stories than expected
        if (eventsWithCovers.length > 0 && eventsWithCovers.length < 5) {
          setActiveIndex(0);
        } else if (eventsWithCovers.length >= 5) {
          setActiveIndex(Math.floor(eventsWithCovers.length / 2));
        }
      } catch (error) {
        console.error("Error fetching stories:", error);
      } finally {
        setIsLoadingStories(false);
      }
    };

    fetchStories();
  }, []);

  // Fetch photos when an event is selected
  useEffect(() => {
    if (!selectedEventId) {
      setSlideshowPhotos([]);
      return;
    }

    const fetchPhotos = async () => {
      setIsLoadingPhotos(true);
      try {
        const response = await fetch(
          `${CMS_BACKEND_URL}/gallery/photos?eventId=${selectedEventId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        }
        const data = await response.json();
        setSlideshowPhotos(data);
      } catch (error) {
        console.error("Error fetching photos:", error);
      } finally {
        setIsLoadingPhotos(false);
      }
    };

    fetchPhotos();
  }, [selectedEventId]);

  // Auto-play logic for modal
  const handleNextImage = useCallback(() => {
    if (!selectedEventId || slideshowPhotos.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % slideshowPhotos.length);
  }, [selectedEventId, slideshowPhotos.length]);

  const handlePrevImage = useCallback(() => {
    if (!selectedEventId || slideshowPhotos.length === 0) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + slideshowPhotos.length) % slideshowPhotos.length
    );
  }, [selectedEventId, slideshowPhotos.length]);

  useEffect(() => {
    if (!selectedEventId || slideshowPhotos.length === 0) return;

    const timer = setTimeout(() => {
      handleNextImage();
    }, 4000);

    return () => clearTimeout(timer);
  }, [handleNextImage, selectedEventId, slideshowPhotos]);

  const openSlideshow = (id: number) => {
    setSelectedEventId(id);
    setCurrentImageIndex(0);
  };

  const closeSlideshow = () => {
    setSelectedEventId(null);
    setCurrentImageIndex(0);
    setSlideshowPhotos([]);
  };

  if (isLoadingStories) {
    return (
      <section className="w-full flex justify-center py-20 bg-white min-h-[400px]">
        <Loader2 className="w-10 h-10 animate-spin text-[#0085E2]" />
      </section>
    );
  }

  if (stories.length === 0) {
    return null; // Or some empty state
  }

  return (
    <>
      <section className="w-full flex justify-center py-20 bg-white overflow-hidden font-family-helvetica mb-[-40px]">
        <div className="w-full max-w-[1282px] flex flex-col items-center px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[48px] font-semibold text-gray-900 leading-tight tracking-tight">
              Our Stories
            </h2>
          </div>

          {/* Accordion Viewport */}
          <div className="flex items-center justify-center w-full h-auto min-h-[600px] md:h-[520px]">
            <div className="flex flex-col md:flex-row gap-3 w-full h-auto md:h-full justify-center">
              {stories.map((story, index) => {
                const isActive = index === activeIndex;

                return (
                  <motion.div
                    key={story.id}
                    // TRIGGER ON HOVER (Desktop) or CLICK (Mobile)
                    onMouseEnter={() => !isMobile && setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    layout
                    animate={{
                      width: isMobile ? "100%" : isActive ? "480px" : "85px",
                      height: isMobile ? (isActive ? "400px" : "60px") : "100%",
                      filter: isActive ? "grayscale(0%)" : "grayscale(100%)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      filter: { duration: 0.3 },
                    }}
                    className="relative rounded-[24px] md:rounded-[60px] overflow-hidden cursor-pointer shadow-lg bg-gray-200 shrink-0"
                  >
                    <img
                      src={story.imageUrl}
                      alt={story.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, delay: 0.15 }}
                          className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10"
                        >
                          <div className="min-w-[400px]">
                            <span className="text-[12px] md:text-[14px] text-white/80 mb-2 block">
                              {story.date}
                            </span>
                            <h3 className="text-[16px] md:text-[20px] font-bold text-white leading-tight mb-4 md:mb-8 line-clamp-3 md:line-clamp-none">
                              {story.title}
                            </h3>
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); // Prevent accordion interaction
                                openSlideshow(story.id);
                              }}
                              className="px-6 md:px-8 py-2 md:py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[14px] md:text-[16px] font-medium hover:bg-white/20 transition-all cursor-pointer"
                            >
                              View Album
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Slideshow Modal */}
      {selectedEventId && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          onClick={closeSlideshow}
        >
          {/* Close Button */}
          <button
            onClick={closeSlideshow}
            className="absolute top-8 right-8 p-3 text-white bg-white/10 hover:bg-white/20 rounded-full transition-all z-[1001] shadow-lg border border-white/10 cursor-pointer"
            title="Close"
          >
            <X className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          <div
            className="flex items-center justify-center gap-2 max-h-[90vh] w-full max-w-7xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Button */}
            <button
              onClick={handlePrevImage}
              disabled={isLoadingPhotos || slideshowPhotos.length <= 1}
              className={`cursor-pointer p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all flex-shrink-0 z-[1001] ${isLoadingPhotos || slideshowPhotos.length <= 1 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
            </button>

            {/* Image Container */}
            <div className="relative shrink-0 flex items-center justify-center min-w-[300px] min-h-[200px]">
              {isLoadingPhotos ? (
                <Loader2 className="w-12 h-12 animate-spin text-white" />
              ) : slideshowPhotos.length > 0 ? (
                <>
                  <img
                    src={slideshowPhotos[currentImageIndex]?.azureUrl}
                    alt={`Slide ${currentImageIndex + 1}`}
                    className="max-h-[85vh] max-w-[calc(100vw-140px)] object-contain rounded-lg shadow-2xl select-none"
                  />

                  {/* Caption / Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/90 font-medium bg-black/60 px-4 py-1 rounded-full backdrop-blur-sm z-10 pointer-events-none">
                    {currentImageIndex + 1} / {slideshowPhotos.length}
                  </div>
                </>
              ) : (
                <div className="text-white text-lg">No photos available</div>
              )}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNextImage}
              disabled={isLoadingPhotos || slideshowPhotos.length <= 1}
              className={`cursor-pointer p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all flex-shrink-0 z-[1001] ${isLoadingPhotos || slideshowPhotos.length <= 1 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default StoriesSection;
