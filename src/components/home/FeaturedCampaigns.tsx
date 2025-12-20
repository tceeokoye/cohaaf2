"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Calendar } from "lucide-react";
import { setCampaigns } from "@/store/slices/campaignSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import DonateModal from "../user/payment-modal";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);

const getInitialOffset = (index: number) => {
  if (index % 3 === 0) return { x: -100, y: 0 };
  if (index % 3 === 1) return { x: 100, y: 0 };
  return { x: 0, y: 50 };
};

export const FeaturedCampaigns = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const campaigns = useSelector((state: RootState) => state.campaign.campaigns);
  const selectedCampaigns = campaigns.filter(
    (item) => item.status === "inprogress"
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/v1/admin/campaign/get");
      const data = await res.json();
      if (data.success) {
        dispatch(setCampaigns(data.campaigns));
      }
    } catch (err) {
      console.error("Failed to fetch campaigns:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return (
    <section className="section-padding">
      <div className="container-custom" ref={containerRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Active Campaigns
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Make a Difference <span className="text-gradient">Today</span>
            </h2>
          </div>
          <Link href="/campaigns">
            <Button variant="outline" className="group">
              View All Campaigns
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </Link>
        </motion.div>

        <AnimatePresence mode="popLayout">
          {selectedCampaigns.length === 0 ? (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="text-center col-span-full py-20"
            >
              <p className="text-muted-foreground text-lg mb-6">
                No active campaigns at the moment.
              </p>
              <Link href="/campaigns">
                <Button variant="outline" className="mx-auto">
                  View Previous Campaigns
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedCampaigns.map((campaign, index) => {
                const initialOffset = getInitialOffset(index);

                return (
                  <motion.div
                    key={campaign._id}
                    initial={{ opacity: 0, ...initialOffset }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                      mass: 0.5,
                      delay: index * 0.2,
                    }}
                    className="group bg-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105"
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <motion.img
                        src={campaign.imageUrl}
                        alt={campaign.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-primary-foreground text-sm">
                        <Calendar size={14} />
                        <span>{campaign.endDate}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {campaign.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                        {campaign.description}
                      </p>

                      {/* Progress */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium text-foreground">
                            {formatCurrency(campaign.donatedAmount)}
                          </span>
                          <span className="text-muted-foreground">
                            of {formatCurrency(campaign.amount)}
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${
                                (campaign.donatedAmount / campaign.amount) * 100
                              }%`,
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                          />
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Target size={16} className="text-accent" />
                          <span>
                            {Math.round(
                              (campaign.donatedAmount / campaign.amount) * 100
                            )}
                            % funded
                          </span>
                        </div>

                        <Button
                          onClick={() => {
                            setSelectedCampaign({
                              id: campaign._id,
                              title: campaign.title,
                            });
                            setIsModalOpen(true);
                          }}
                          variant="warm"
                          size="sm"
                         
                        >
                          Donate
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
      {selectedCampaign && (
        <DonateModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          campaignId={selectedCampaign.id}
          campaignTitle={selectedCampaign.title}
        />
      )}
    </section>
  );
};
