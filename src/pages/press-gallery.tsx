import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  Loader2,
} from "lucide-react";
import GalleryCard from "../components/GalleryCard";
import PageBanner from "../components/PageBanner";

interface PressEvent {
  id: string;
  title: string;
  eventDate: string;
  category: string;
  description: string | null;
  coverImageUrl: string | null;
}

interface PressPhoto {
  id: string;
  azureUrl: string;
  originalName: string;
  description: string | null;
}

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

function PressGallery() {
  const isArchive = false;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAlbum, setSelectedAlbum] = useState<PressEvent | null>(null);
  const [albumPhotos, setAlbumPhotos] = useState<PressPhoto[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [events, setEvents] = useState<PressEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const ITEMS_PER_PAGE = 12;

  // Fetch events from CMS
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        const category = isArchive ? "archive" : "current";
        const res = await fetch(
          `${CMS_BACKEND_URL}/press/events?category=${category}`
        );
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
        }
      } catch (error) {
        console.error("Failed to fetch press events:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, [isArchive]);

  // Pagination Logic
  const totalPages = Math.ceil(events.length / ITEMS_PER_PAGE);
  const paginatedData = events.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Fetch photos for selected album
  const handleAlbumClick = async (event: PressEvent) => {
    setSelectedAlbum(event);
    setCurrentImageIndex(0);
    try {
      const res = await fetch(
        `${CMS_BACKEND_URL}/press/photos?eventId=${event.id}`
      );
      if (res.ok) {
        const photos = await res.json();
        setAlbumPhotos(photos);
      }
    } catch (error) {
      console.error("Failed to fetch press photos:", error);
    }
  };

  // Slideshow Navigation
  const nextImage = () => {
    if (albumPhotos.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % albumPhotos.length);
    }
  };
  const prevImage = () => {
    if (albumPhotos.length > 0) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + albumPhotos.length) % albumPhotos.length
      );
    }
  };

  // Auto-advance slideshow
  useEffect(() => {
    if (!selectedAlbum || albumPhotos.length <= 1) return;
    const timer = setInterval(nextImage, 4000);
    return () => clearInterval(timer);
  }, [selectedAlbum, albumPhotos.length, currentImageIndex]);

  return (
    <div className="min-h-screen bg-white font-family-helvetica pb-20">
      <PageBanner title="Press Gallery" />

      <div className="w-full max-w-[1282px] mx-auto px-4 py-12">
        {/* Loading */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-3 text-gray-500">Loading press gallery...</span>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-[18px] font-medium mb-2">
              No press events uploaded yet
            </p>
            <p className="text-[14px]">
              Press events will appear here once uploaded via the admin panel.
            </p>
          </div>
        ) : (
          <>
            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {paginatedData.map((event) => (
                <GalleryCard
                  key={event.id}
                  description={event.title}
                  date=""
                  images={[
                    event.coverImageUrl ||
                      "https://placehold.co/600x400?text=Press",
                  ]}
                  onClick={() => handleAlbumClick(event)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-4 text-[14px] text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Slideshow Modal */}
      {selectedAlbum && albumPhotos.length > 0 && (
        <div className="fixed inset-0 z-[101] bg-black/90 flex items-center justify-center p-4">
          {/* X button */}
          <button
            onClick={() => {
              setSelectedAlbum(null);
              setAlbumPhotos([]);
            }}
            className="absolute top-3 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white z-50 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 text-white/70 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="max-w-3xl w-full flex flex-col items-center">
            <img
              src={albumPhotos[currentImageIndex]?.azureUrl}
              alt={
                albumPhotos[currentImageIndex]?.originalName || "Press photo"
              }
              className="max-h-[60vh] object-contain rounded-lg"
            />
            <p className="text-white/80 text-[14px] mt-4">
              {currentImageIndex + 1} / {albumPhotos.length} -{" "}
              {selectedAlbum.title}
            </p>
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 text-white/70 hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </div>
  );
}

export default PressGallery;
