import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Calendar } from "lucide-react";
import campaignEducation from "@/assets/campaign-education.jpg";
import campaignWater from "@/assets/campaign-water.jpg";
import campaignHealth from "@/assets/campaign-health.jpg";

const campaigns = [
  {
    id: 1,
    image: campaignEducation,
    title: "Education for All",
    description: "Providing quality education and school supplies to children in rural communities.",
    raised: 2500000,
    goal: 5000000,
    deadline: "March 2025",
  },
  {
    id: 2,
    image: campaignWater,
    title: "Clean Water Initiative",
    description: "Building wells and water systems to provide clean drinking water to villages.",
    raised: 3200000,
    goal: 4000000,
    deadline: "February 2025",
  },
  {
    id: 3,
    image: campaignHealth,
    title: "Healthcare Outreach",
    description: "Free medical checkups and treatment for underserved communities.",
    raised: 1800000,
    goal: 3000000,
    deadline: "April 2025",
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const FeaturedCampaigns = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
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
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Campaign Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <motion.img
                  src={campaign.image.src}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-primary-foreground text-sm">
                  <Calendar size={14} />
                  <span>{campaign.deadline}</span>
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
                      {formatCurrency(campaign.raised)}
                    </span>
                    <span className="text-muted-foreground">
                      of {formatCurrency(campaign.goal)}
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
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
                    <span>{Math.round((campaign.raised / campaign.goal) * 100)}% funded</span>
                  </div>
                  <Link href="/contact">
                    <Button variant="warm" size="sm">
                      Donate
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
