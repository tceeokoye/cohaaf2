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

const campaigns = [
  {
    id: 1,
    image: campaignEducation,
    title: "Education for All",
    category: "Education",
    description:
      "Providing quality education and school supplies to children in rural communities. Our program includes building schools, training teachers, and providing scholarships.",
    raised: 2500000,
    goal: 5000000,
    deadline: "March 2025",
    volunteers: 25,
    status: "active",
  },
  {
    id: 2,
    image: campaignWater,
    title: "Clean Water Initiative",
    category: "Infrastructure",
    description:
      "Building wells and water systems to provide clean drinking water to villages. Access to clean water is fundamental to community health and development.",
    raised: 3200000,
    goal: 4000000,
    deadline: "February 2025",
    volunteers: 18,
    status: "active",
  },
  {
    id: 3,
    image: campaignHealth,
    title: "Healthcare Outreach",
    category: "Healthcare",
    description:
      "Free medical checkups and treatment for underserved communities. We bring doctors, nurses, and medical supplies to remote areas.",
    raised: 1800000,
    goal: 3000000,
    deadline: "April 2025",
    volunteers: 30,
    status: "active",
  },
  {
    id: 4,
    image: gallery1,
    title: "Women Empowerment",
    category: "Empowerment",
    description:
      "Skills training and microfinance support for women in rural areas. Helping women build sustainable businesses and support their families.",
    raised: 1200000,
    goal: 2500000,
    deadline: "June 2025",
    volunteers: 15,
    status: "active",
  },
  {
    id: 5,
    image: gallery2,
    title: "Food Security Program",
    category: "Food",
    description:
      "Regular food distribution and agricultural support for vulnerable families. Ensuring no family goes hungry in our communities.",
    raised: 2000000,
    goal: 2000000,
    deadline: "Completed",
    volunteers: 40,
    status: "completed",
  },
  {
    id: 6,
    image: gallery4,
    title: "Rural Infrastructure",
    category: "Infrastructure",
    description:
      "Building roads, bridges, and community centers in underserved areas. Infrastructure is key to unlocking community potential.",
    raised: 800000,
    goal: 6000000,
    deadline: "December 2025",
    volunteers: 20,
    status: "active",
  },
];

const categories = ["All", "Education", "Healthcare", "Infrastructure", "Empowerment", "Food"];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 }).format(amount);

export default function CampaignsPage() {
  // Convert images to URLs for client-side components
  const plainCampaigns = campaigns.map((c) => {
    const img = c.image as StaticImageData | string | undefined;
    const imageUrl = typeof img === "object" && img && "src" in img ? img.src : String(img || "");
    return { ...c, image: imageUrl };
  });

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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Join Our Campaigns</h2>
            <p className="text-muted-foreground">
              Every campaign is designed to address real needs in our communities. Your support makes it all possible.
            </p>
          </div>

          <CampaignsClient initialCampaigns={plainCampaigns} initialCategories={categories} />
        </div>
      </section>
    </Layout>
  );
}
