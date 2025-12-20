"use client";

import { notFound, useParams } from "next/navigation";
import { Layout } from "@/components/layout/Layout";
import { Calendar, Clock, User, Tag } from "lucide-react";
import PageHero from "@/components/PageHero";
import heroBlog from "@/assets/hero-blog.jpg";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { RootState } from "@/store";
import { useSelector } from "react-redux";

// TEMP: hardcoded blog data
const blogPosts = [
  {
    slug: "community-food-distribution-reaching-500-families",
    title: "Community Food Distribution: Reaching 500 Families",
    image: heroBlog,
    excerpt:
      "Our latest food distribution drive reached over 500 families in Woji and surrounding communities.",
    content: `
      <p>In November 2024, COHAAF carried out one of its largest food distribution drives to date.</p>
      <p>Over <strong>500 families</strong> in Woji and nearby communities received essential food items including rice, beans, garri, and cooking oil.</p>
      <p>This initiative was made possible through generous donations from our partners and supporters.</p>
      <p>Beyond food, the outreach strengthened community trust and reinforced our mission to fight hunger and poverty.</p>
      <p>We remain committed to expanding this program in 2025.</p>
    `,
    author: "Admin",
    date: "November 5, 2024",
    readTime: "3 min read",
    category: "News",
    tags: ["Food", "Community", "Outreach"],
  },
];

export default function BlogReadMorePage() {
  const blogs = useSelector((state: RootState) => state.blog.blogs);
  const params = useParams();
  const post = blogs.find((p) => p.slug === params.slug);

  if (!post) return notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <Layout>
      {/* Hero Section */}
       <PageHero
        images={[post.image]}
        badge={post.category}
        title={post.title}
        subtitle={post.excerpt}
      />

      {/* Author & Meta Info */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8 border-b border-border pb-4"
          >
            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-1">
                <User size={14} /> {post.author}
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={14} />{" "}
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-1">
                <Clock size={14} /> {post.readTime}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {post.tags?.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-muted-foreground"
                >
                  <Tag size={12} /> {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share / Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4 mb-12"
          >
            <span className="font-medium text-muted-foreground">Share:</span>
            <Link href="#" className="text-blue-500 hover:underline">
              Twitter
            </Link>
            <Link href="#" className="text-blue-700 hover:underline">
              Facebook
            </Link>
            <Link href="#" className="text-pink-500 hover:underline">
              Instagram
            </Link>
          </motion.div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Related Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((rel, idx) => (
                  <motion.div
                    key={rel.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 * idx }}
                    className="group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
                  >
                    <div className="relative h-40 md:h-48">
                      <motion.img
                        src={rel.image.src}
                        alt={rel.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
