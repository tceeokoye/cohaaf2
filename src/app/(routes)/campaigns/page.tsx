"use client"


import PageHero from "@/components/PageHero";
import type { StaticImageData } from "next/image";
import campaignEducation from "@/assets/campaign-education.jpg";
import campaignWater from "@/assets/campaign-water.jpg";
import campaignHealth from "@/assets/campaign-health.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import heroCampaigns from "@/assets/hero-campaigns.jpg";
import outreach1 from "@/assets/outreach-1.jpg";
import community3 from "@/assets/community-3.jpg";
import CampaignsClient from "@/components/CampaignsClient";
import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";
import { Campaign } from "@/types/global";
import { setCampaigns } from "@/store/slices/campaignSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";


const categories = [
  "Education",
  "Community",
  "Elderly",
  "Empowerment",
  "Children",
  "Healthcare",
  "Infrastructure",
  "Events",
  "Others",
  "Food",
];



export default function CampaignsPage() {
  // Convert images to URLs for client-side components
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const campaigns = useSelector((state:RootState)=> state.campaign.campaigns)

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/v1/admin/campaign/get"); // your GET endpoint
      const data = await res.json();
      if (data.success) {
        dispatch(setCampaigns(data.campaigns)); // ✅ TypeScript safe
      }
      console.log("campains:", data);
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
    <Layout>
      <PageHero
        images={[heroCampaigns, outreach1, community3]}
        badge="Our Campaigns"
        title="Making a Real Difference"
        subtitle="Support our ongoing initiatives to transform lives and communities across Nigeria."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Featured Campaigns
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Join Our Campaigns
            </h2>
            <p className="text-muted-foreground">
              Every campaign is designed to address real needs in our
              communities. Your support makes it all possible.
            </p>
          </div>

          <CampaignsClient
            initialCampaigns={campaigns}
            initialCategories={categories}
          />
        </div>
      </section>
    </Layout>
  );
}
