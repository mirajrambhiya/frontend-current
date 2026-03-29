import { useState } from "react";
import { X, Play } from "lucide-react";
import standingorders from "/assets/standingorders.svg";
import { usePdfs } from "../../../components/PdfDisplay";

const GreenTheatreFestivalVideos = () => {
  const { pdfs } = usePdfs("/waste-management/solid-waste/green-theatre-festival-videos");
  const videoItems = pdfs.map((pdf, i) => ({ id: i, title: pdf.name || pdf.originalName || `Video ${i + 1}`, videoUrl: pdf.azureUrl }));

  const [selectedVideo, setSelectedVideo] = useState<{ title: string; videoUrl: string } | null>(null);
  const openVideo = (video: { title: string; videoUrl: string }) => { setSelectedVideo(video); document.body.style.overflow = "hidden"; };
  const closeVideo = () => { setSelectedVideo(null); document.body.style.overflow = "auto"; };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-family-helvetica text-[#333333]">
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[24px] md:rounded-t-[48px] overflow-hidden">
            <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `url(${standingorders})` }} />
            <div className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105" style={{ backgroundImage: `url(${standingorders})`, maskImage: "linear-gradient(to bottom, black 0%, transparent 70%)" }} />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-30px]">
              <h1 className="text-[28px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-none mb-8">Green Theatre Festival - Videos</h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {videoItems.length === 0 ? (
            <div className="flex items-center justify-center min-h-[200px] text-gray-400 italic">Content will be available soon.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {videoItems.map((video) => (
                <div key={video.id} onClick={() => openVideo(video)} className="group flex flex-col gap-4 cursor-pointer">
                  <div className="relative aspect-video rounded-2xl overflow-hidden shadow-sm hover:shadow-md bg-gray-100 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500"><Play className="w-5 h-5 text-[#00A3FF] fill-[#00A3FF] ml-0.5" /></div>
                  </div>
                  <h4 className="text-[15px] font-bold text-gray-800 leading-snug group-hover:text-[#00A3FF] transition-colors">{video.title}</h4>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {selectedVideo && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center" onClick={closeVideo}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <div className="relative z-10 w-full max-w-5xl mx-4 animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeVideo} className="absolute -top-14 right-0 p-3 text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer shadow-lg backdrop-blur-sm border border-white/10"><X className="w-8 h-8" /></button>
            <div className="bg-black rounded-[32px] overflow-hidden shadow-2xl border border-white/10 aspect-video"><video src={selectedVideo.videoUrl} controls autoPlay className="w-full h-full" /></div>
            <div className="mt-6 text-white text-center"><h2 className="text-[20px] font-bold tracking-tight">{selectedVideo.title}</h2></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GreenTheatreFestivalVideos;
