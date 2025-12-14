"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { X, Play, Image as ImageIcon } from "lucide-react";
import PageHero from "@/components/PageHero";
import heroChildren from "@/assets/hero-children.jpg";
import heroElderly from "@/assets/hero-elderly.jpg";
import heroCommunity from "@/assets/hero-community.jpg";
import campaignEducation from "@/assets/campaign-education.jpg";
import campaignWater from "@/assets/campaign-water.jpg";
import campaignHealth from "@/assets/campaign-health.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import team from "@/assets/team.jpg";
import outreach1 from "@/assets/outreach-1.jpg";
import outreach2 from "@/assets/outreach-2.jpg";
import teamPhoto1 from "@/assets/team-photo-1.jpg";
import teamPhoto2 from "@/assets/team-photo-2.jpg";
import teamPhoto3 from "@/assets/team-photo-3.jpg";
import community1 from "@/assets/community-1.jpg";
import community2 from "@/assets/community-2.jpg";
import community3 from "@/assets/community-3.jpg";
import community4 from "@/assets/community-4.jpg";
import community5 from "@/assets/community-5.jpg";
import heroGallery from "@/assets/hero-gallery.jpg";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";
import event4 from "@/assets/event-4.jpg";
import event5 from "@/assets/event-5.jpg";
import event6 from "@/assets/event-6.jpg";
import event7 from "@/assets/event-7.jpg";
import event8 from "@/assets/event-8.jpg";
import event9 from "@/assets/event-9.jpg";
import event10 from "@/assets/event-10.jpg";

type MediaItem = {
  id: number;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  title: string;
  category: string;
};

const mediaItems: MediaItem[] = [
  { id: 1, type: "image", src: outreach1.src, title: "Food Distribution Outreach", category: "Outreach" },
  { id: 2, type: "image", src: outreach2.src, title: "Community Food Aid", category: "Outreach" },
  { id: 3, type: "image", src: teamPhoto1.src, title: "COHAAF Team Members", category: "Team" },
  { id: 4, type: "image", src: teamPhoto2.src, title: "Foundation Leaders", category: "Team" },
  { id: 5, type: "image", src: teamPhoto3.src, title: "Volunteer Team", category: "Team" },
  { id: 6, type: "image", src: community1.src, title: "Community Engagement", category: "Community" },
  { id: 7, type: "image", src: community2.src, title: "Village Outreach", category: "Community" },
  { id: 8, type: "image", src: community3.src, title: "Elderly Support Program", category: "Elderly" },
  { id: 9, type: "image", src: community4.src, title: "Women Empowerment", category: "Empowerment" },
  { id: 10, type: "image", src: community5.src, title: "Community Gathering", category: "Community" },
  { id: 11, type: "image", src: event1.src, title: "Team Outreach Event", category: "Events" },
  { id: 12, type: "image", src: event2.src, title: "Volunteer Leaders", category: "Team" },
  { id: 13, type: "image", src: event3.src, title: "Women with Child", category: "Community" },
  { id: 14, type: "image", src: event4.src, title: "Foundation Members", category: "Team" },
  { id: 15, type: "image", src: event5.src, title: "Community Support", category: "Community" },
  { id: 16, type: "image", src: event6.src, title: "Elderly Care", category: "Elderly" },
  { id: 17, type: "image", src: event7.src, title: "Volunteers Together", category: "Team" },
  { id: 18, type: "image", src: event8.src, title: "Team Leaders", category: "Team" },
  { id: 19, type: "image", src: event9.src, title: "Community Distribution", category: "Outreach" },
  { id: 20, type: "image", src: event10.src, title: "Board Members", category: "Team" },
  { id: 21, type: "image", src: heroChildren.src, title: "Children Playing", category: "Children" },
  { id: 22, type: "image", src: heroElderly.src, title: "Elderly Care Program", category: "Elderly" },
  { id: 23, type: "image", src: heroCommunity.src, title: "Community Building", category: "Community" },
  { id: 24, type: "image", src: campaignEducation.src, title: "Education Program", category: "Education" },
  { id: 25, type: "image", src: campaignWater.src, title: "Clean Water Initiative", category: "Infrastructure" },
  { id: 26, type: "image", src: campaignHealth.src, title: "Healthcare Outreach", category: "Healthcare" },
  { id: 27, type: "image", src: gallery1.src, title: "Women Empowerment", category: "Empowerment" },
  { id: 28, type: "image", src: gallery2.src, title: "Food Distribution", category: "Community" },
  { id: 29, type: "image", src: gallery3.src, title: "Happy Children", category: "Children" },
  { id: 30, type: "image", src: gallery4.src, title: "Road Construction", category: "Infrastructure" },
  { id: 31, type: "image", src: gallery5.src, title: "Cultural Celebration", category: "Events" },
  { id: 32, type: "image", src: team.src, title: "Our Team", category: "Team" },
  { id: 33, type: "video", src: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnail: outreach1.src, title: "Our Mission Video", category: "Videos" },
  { id: 34, type: "video", src: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumbnail: community2.src, title: "Community Impact", category: "Videos" },
];

const categories = ["All", "Outreach", "Team", "Community", "Elderly", "Empowerment", "Children", "Education", "Healthcare", "Infrastructure", "Events", "Videos"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const filteredItems = filter === "All"
    ? mediaItems
    : filter === "Videos"
    ? mediaItems.filter((item) => item.type === "video")
    : mediaItems.filter((item) => item.category === filter && item.type === "image");

  return (
    <Layout>
      <PageHero
        images={[heroGallery, event1, event9, community1]}
        badge="Our Gallery"
        title="Moments of Impact"
        subtitle="Explore photos and videos documenting our journey of hope and transformation."
      />

      {/* Filters */}
      <section className="py-8 border-b border-border sticky top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  filter === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setSelectedItem(item)}
                  className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer"
                >
                  <img
                    src={item.type === "video" ? item.thumbnail : item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {item.type === "video" ? (
                      <Play size={48} className="text-white" fill="white" />
                    ) : (
                      <ImageIcon size={48} className="text-white" />
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-semibold">{item.title}</p>
                    <p className="text-white/70 text-xs">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {selectedItem.type === "video" ? (
                <iframe
                  width="100%"
                  height="500"
                  src={selectedItem.src}
                  title={selectedItem.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                />
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full h-auto rounded-lg"
                />
              )}
              <div className="absolute -top-12 right-0 text-white">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={28} />
                </button>
              </div>
              <div className="mt-4 text-white">
                <h3 className="text-lg font-semibold">{selectedItem.title}</h3>
                <p className="text-white/60 text-sm">{selectedItem.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
