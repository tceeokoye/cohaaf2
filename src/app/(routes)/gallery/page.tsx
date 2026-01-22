"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Play, Image as ImageIcon } from "lucide-react";
import PageHero from "@/components/PageHero";
import heroGallery from "@/assets/hero-gallery.jpg";
import event1 from "@/assets/event-1.jpg";
import event9 from "@/assets/event-9.jpg";
import community1 from "@/assets/community-1.jpg";
import { MediaItem } from "@/types/global";
import { useDispatch, useSelector } from "react-redux";
import { setGallery } from "@/store/slices/gallerySlice";
import { toast } from "sonner";
import { RootState } from "@/store";

const categories = [
  "All",
  "Outreach",
  "Team",
  "Community",
  "Elderly",
  "Empowerment",
  "Children",
  "Education",
  "Healthcare",
  "Infrastructure",
  "Events",
  "Videos",
];

function convertYouTubeURL(url: string) {
  let videoId = "";
  if (url.includes("youtu.be")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("youtube.com/watch")) {
    const params = new URLSearchParams(url.split("?")[1]);
    videoId = params.get("v") || "";
  }
  return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
}

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);
  const dispatch = useDispatch();
  const mediaItems = useSelector((state: RootState) => state.gallery.gallery);

  const fetchGallery = async () => {
    try {
      const res = await fetch("/api/v1/admin/gallary/get");
      const data = await res.json();
      if (data.success) {
        dispatch(setGallery(data.media));
      } else {
        throw new Error(data.message);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to fetch gallery");
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const filteredItems =
    filter === "All"
      ? mediaItems
      : filter === "Videos"
      ? mediaItems.filter((item) => item.type === "video")
      : mediaItems.filter(
          (item) => item.category === filter && item.type === "image"
        );

  return (
    <Layout className="">
      <PageHero
        images={[heroGallery, event1, event9, community1]}
        badge="Our Gallery"
        title="Moments of Impact"
        subtitle="Explore photos and videos documenting our journey."
      />

      {/* Filters */}
      <div className="sticky overflow-x-hidden w-full top-[64px] z-40 bg-background/95 px-10 flex  md:-mx-6  border-b border-border">
        <section className=" border-b w-full overflow-x-auto border-border  ">
          <div className="flex py-6 items-center gap-2 overflow-x-auto md:overflow-x-hidden">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm ${
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom ">
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="col-span-full text-center text-muted-foreground py-20 text-lg font-medium"
              >
                {filter === "All"
                  ? "No media available at the moment."
                  : `No ${filter.toLowerCase()} found in the gallery.`}
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setPreviewMedia(item)}
                    className="relative cursor-pointer rounded-xl overflow-hidden aspect-square group"
                  >
                    <img
                      src={item.type === "video" ? item.thumbnail : item.src}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    />

                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      {item.type === "video" ? (
                        <Play size={48} className="text-white" />
                      ) : (
                        <ImageIcon size={48} className="text-white" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setPreviewMedia(null)}
          >
            <div
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {previewMedia.type === "video" ? (
                previewMedia.src.includes("youtube") ? (
                  <iframe
                    src={convertYouTubeURL(previewMedia.src)}
                    className="w-full h-96 rounded-lg"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={previewMedia.src}
                    controls
                    autoPlay
                    className="w-full rounded-lg"
                  />
                )
              ) : (
                <img
                  src={previewMedia.src}
                  alt={previewMedia.title}
                  className="w-full rounded-lg"
                />
              )}

              <button
                className="absolute top-2 right-2 text-white text-2xl"
                onClick={() => setPreviewMedia(null)}
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
