// src/sections/BlogSection.tsx
"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { blogPosts } from "@/constants/blog";
import clsx from "clsx";

const colorMap: Record<string, string> = {
  teal: "bg-teal text-navy",
  gold: "bg-gold text-navy",
  blue: "bg-blue text-white",
};

export default function BlogSection() {
  return (
    <section id="blog" className="bg-off-white section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionLabel>Health Insights</SectionLabel>
          <SectionHeading>Latest from Our Blog</SectionHeading>
          <p className="text-gray-500 text-sm leading-7">
            Expert articles on heart health, prevention tips, and the latest in
            cardiac care technology.
          </p>
        </div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden border border-black/[0.07] cursor-pointer group"
            >
              {/* Image area */}
              <div className="h-52 relative overflow-hidden bg-navy-mid">
                <div className="w-full h-full bg-gradient-to-br from-teal/20 to-navy-mid flex items-center justify-center">
                  <span className="text-5xl opacity-30">📰</span>
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                {/* Category tag */}
                <span
                  className={clsx(
                    "absolute top-4 left-4 text-xs px-3 py-1 rounded-full font-medium",
                    colorMap[post.categoryColor] || "bg-teal text-navy"
                  )}
                >
                  {post.category}
                </span>
              </div>

              {/* Content area */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-medium text-navy text-base leading-6 line-clamp-2 mt-2 group-hover:text-teal transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="inline-block text-teal text-sm font-medium mt-4">
                  Read Article →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
