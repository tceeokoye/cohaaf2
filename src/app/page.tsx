"use client";

import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { Mission } from "@/components/home/Mission";
import { FeaturedCampaigns } from "@/components/home/FeaturedCampaigns";
import { Impact } from "@/components/home/Impact";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <Layout className="overflow-x-hidden">
   
        {" "}
        <Hero />
        <Mission />
        <FeaturedCampaigns />
        <Impact />
        <Testimonials />
        <CTA />
     
    </Layout>
  );
}
