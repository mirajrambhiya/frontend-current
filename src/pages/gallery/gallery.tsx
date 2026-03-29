import { useState, useEffect } from "react";
import { useSearch } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  Loader2,
} from "lucide-react";
import GalleryCard from "../../components/GalleryCard";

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

const standingorders = "/assets/standingorders.svg";
const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

function Gallery() {
  const search = useSearch({ from: "/photo-gallery" }) as { view?: string };
  const [isArchive, setIsArchive] = useState(search.view === "archive");

  useEffect(() => {
    setIsArchive(search.view === "archive");
  }, [search.view]);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // New state management
  const [events, setEvents] = useState<GalleryEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [slideshowPhotos, setSlideshowPhotos] = useState<GalleryPhoto[]>([]);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);

  const ITEMS_PER_PAGE = 12;

  // Fetch events and their first photo as thumbnail
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        const category = isArchive ? "archive" : "current";
        const response = await fetch(
          `${CMS_BACKEND_URL}/gallery/events?category=${category}&sort=eventDate:desc`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        const data: GalleryEvent[] = await response.json();

        // For each event without a coverImageUrl, fetch the first photo
        const eventsWithThumbnails = await Promise.all(
          data.map(async (event) => {
            if (!event.coverImageUrl) {
              try {
                const photosResponse = await fetch(
                  `${CMS_BACKEND_URL}/gallery/photos?eventId=${event.id}`
                );
                if (photosResponse.ok) {
                  const photos: GalleryPhoto[] = await photosResponse.json();
                  if (photos.length > 0) {
                    // Use the first uploaded photo (oldest, sorted ascending by uploadedAt)
                    // Since the API returns desc order, the last item is the first uploaded
                    const firstPhoto = photos[photos.length - 1];
                    return { ...event, coverImageUrl: firstPhoto.azureUrl };
                  }
                }
              } catch (err) {
                console.error("Error fetching first photo for event:", err);
              }
            }
            return event;
          })
        );

        setEvents(eventsWithThumbnails);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [isArchive]);

  // Fetch photos when an event is selected
  useEffect(() => {
    if (!selectedEvent) {
      setSlideshowPhotos([]);
      return;
    }

    const fetchPhotos = async () => {
      setIsLoadingPhotos(true);
      try {
        const response = await fetch(
          `${CMS_BACKEND_URL}/gallery/photos?eventId=${selectedEvent.id}`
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
  }, [selectedEvent]);

  // Derived data for pagination
  const totalPages = Math.ceil(events.length / ITEMS_PER_PAGE);
  const paginatedData = events.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset page on toggle
  useEffect(() => {
    setCurrentPage(1);
  }, [isArchive]);

  // Auto-play logic
  useEffect(() => {
    if (!selectedEvent || slideshowPhotos.length === 0) return;

    const timer = setTimeout(() => {
      handleNextImage();
    }, 4000);

    return () => clearTimeout(timer);
  }, [currentImageIndex, selectedEvent, slideshowPhotos]);

  const handleNextImage = () => {
    if (!selectedEvent || slideshowPhotos.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % slideshowPhotos.length);
  };

  const handlePrevImage = () => {
    if (!selectedEvent || slideshowPhotos.length === 0) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + slideshowPhotos.length) % slideshowPhotos.length
    );
  };

  const openSlideshow = (event: GalleryEvent) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
  };

  const closeSlideshow = () => {
    setSelectedEvent(null);
    setCurrentImageIndex(0);
    setSlideshowPhotos([]);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: "smooth" }); // Scroll to top of grid
  };

  // Generate page numbers logic
  const getPageNumbers = (currentPage: number, totalPages: number) => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }
    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }
    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-20 font-family-helvetica">
      {/* Top Banner */}
      <div className="w-full h-[250px] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${standingorders})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>

        <div className="relative z-10 h-full max-w-[1282px] mx-auto px-4 flex flex-col justify-center text-white">
          <div className="flex items-center gap-2 mb-4 text-sm opacity-80">
            <span>Home</span>
            <span>&gt;</span>
            <span>Gallery</span>
          </div>
          <h1 className="text-[36px] font-bold leading-tight">Photo Gallery</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-[1282px] mx-auto px-4 py-8">
        {/* Header Row with Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
          <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 uppercase">
            {isArchive ? "Archive: Photo Gallery" : "Current Photo Gallery"}
          </h2>

          {/* Toggle Switch */}
          <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0 w-fit">
            <button
              onClick={() => setIsArchive(false)}
              className={`cursor-pointer px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${!isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Current
            </button>
            <button
              onClick={() => setIsArchive(true)}
              className={`cursor-pointer px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Archive
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#0085E2]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {paginatedData.map((item) => (
              <GalleryCard
                key={item.id}
                images={[item.coverImageUrl]}
                description={item.description || item.title}
                date={new Date(item.eventDate).getFullYear().toString()}
                onClick={() => openSlideshow(item)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-16">
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 transition-colors ${
                currentPage === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-400 hover:border-[#0085E2] hover:text-[#0085E2] cursor-pointer"
              }`}
            >
              <ChevronsLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 transition-colors ${
                currentPage === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-400 hover:border-[#0085E2] hover:text-[#0085E2] cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {getPageNumbers(currentPage, totalPages).map((page, index) => (
              <button
                key={index}
                onClick={() =>
                  typeof page === "number" && handlePageChange(page)
                }
                disabled={typeof page !== "number"}
                className={`w-10 h-10 flex items-center justify-center rounded-xl font-medium transition-colors ${
                  page === currentPage
                    ? "bg-[#0085E2] text-white shadow-md"
                    : typeof page === "number"
                      ? "border border-gray-200 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] cursor-pointer"
                      : "text-gray-400 cursor-default"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() =>
                handlePageChange(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 transition-colors ${
                currentPage === totalPages
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-400 hover:border-[#0085E2] hover:text-[#0085E2] cursor-pointer"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 transition-colors ${
                currentPage === totalPages
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-400 hover:border-[#0085E2] hover:text-[#0085E2] cursor-pointer"
              }`}
            >
              <ChevronsRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Slideshow Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4"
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
            className="flex items-center justify-center gap-2 w-full max-w-5xl"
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
            <div className="relative flex items-center justify-center min-w-[300px] min-h-[200px]">
              {isLoadingPhotos ? (
                <Loader2 className="w-12 h-12 animate-spin text-white" />
              ) : slideshowPhotos.length > 0 ? (
                <img
                  src={slideshowPhotos[currentImageIndex]?.azureUrl}
                  alt={`Slide ${currentImageIndex + 1}`}
                  className="max-h-[62vh] max-w-[calc(100vw-140px)] object-contain rounded-lg shadow-2xl select-none"
                />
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

          <p className="text-white/80 text-[14px] mt-5 text-center" onClick={(e) => e.stopPropagation()}>
            {currentImageIndex + 1} / {slideshowPhotos.length} —{" "}
            {selectedEvent.title}
          </p>
        </div>
      )}
    </div>
  );
}

export default Gallery;
