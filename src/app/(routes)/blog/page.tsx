"use client";

import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import team from "@/assets/team.jpg";
import heroBlog from "@/assets/hero-blog.jpg";
import event3 from "@/assets/event-3.jpg";
import event6 from "@/assets/event-6.jpg";

const blogPosts = [
  {
    id: 1,
    image: gallery3,
    title: "How COHAAF is Changing Lives: 2024 Impact Report",
    excerpt: "A comprehensive look at our achievements this year, from building schools to providing healthcare to thousands of community members across Nigeria.",
    author: "Admin",
    date: "November 28, 2024",
    readTime: "5 min read",
    category: "Impact",
    featured: true,
  },
  {
    id: 2,
    image: gallery1,
    title: "Women Empowerment: Skills Training Success Stories",
    excerpt: "Meet the women who transformed their lives through our vocational training programs. From tailoring to farming, these women are now entrepreneurs.",
    author: "COHAAF Team",
    date: "November 15, 2024",
    readTime: "4 min read",
    category: "Stories",
    featured: false,
  },
  {
    id: 3,
    image: gallery2,
    title: "Community Food Distribution: Reaching 500 Families",
    excerpt: "Our latest food distribution drive reached over 500 families in Woji and surrounding communities. Here's how your donations made it possible.",
    author: "Admin",
    date: "November 5, 2024",
    readTime: "3 min read",
    category: "News",
    featured: false,
  },
  {
    id: 4,
    image: gallery4,
    title: "Building Roads, Building Futures: Infrastructure Update",
    excerpt: "The completion of the community road project has opened up new opportunities for trade and education in rural areas.",
    author: "COHAAF Team",
    date: "October 20, 2024",
    readTime: "4 min read",
    category: "Projects",
    featured: false,
  },
  {
    id: 5,
    image: team,
    title: "Meet Our Volunteers: The Heart of COHAAF",
    excerpt: "Our volunteers are the backbone of our organization. Learn about their stories and what motivates them to give back.",
    author: "Admin",
    date: "October 10, 2024",
    readTime: "6 min read",
    category: "Team",
    featured: false,
  },
  {
    id: 6,
    image: gallery5,
    title: "Cultural Celebration: Unity in Diversity",
    excerpt: "Our annual community gathering brought together people from different backgrounds to celebrate our shared humanity.",
    author: "COHAAF Team",
    date: "September 25, 2024",
    readTime: "3 min read",
    category: "Events",
    featured: false,
  },
];

export default function Blog() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <Layout>
      {/* Hero */}
      <PageHero
        images={[heroBlog]}
        badge="Our Blog"
        title="Stories, News & Updates"
        subtitle="Stay updated with our latest projects, success stories, and community news."
      />

      {/* Featured Post */}
      {featuredPost && (
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid lg:grid-cols-2 gap-8 items-center bg-card rounded-2xl overflow-hidden shadow-medium"
            >
              <div className="relative h-72 lg:h-full">
                <img
                  src={featuredPost.image.src}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{featuredPost.date}</span>
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button variant="warm" size="sm">
                    Read More
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Latest Articles
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={post.image.src}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User size={12} />
                      <span>{post.author}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">
                      Read
                      <ArrowRight size={14} />
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Stay Updated
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest news, stories, and updates from COHAAF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-secondary"
              />
              <Button variant="hero" size="lg">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
