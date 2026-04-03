// src/constants/blog.ts
import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    category: "Prevention",
    categoryColor: "teal",
    date: "March 15, 2025",
    readTime: "5 min read",
    title: "10 Daily Habits That Dramatically Improve Heart Health",
    excerpt:
      "Simple lifestyle changes proven by research to reduce cardiac risk by up to 40% over five years.",
    image: "/images/blog/blog-1.jpg",
  },
  {
    id: "2",
    category: "Nutrition",
    categoryColor: "gold",
    date: "February 28, 2025",
    readTime: "7 min read",
    title: "The Heart-Healthy Mediterranean Diet Explained",
    excerpt:
      "Why cardiologists worldwide recommend this eating pattern and how to start incorporating it today.",
    image: "/images/blog/blog-2.jpg",
  },
  {
    id: "3",
    category: "Technology",
    categoryColor: "blue",
    date: "January 10, 2025",
    readTime: "6 min read",
    title: "How AI Is Revolutionizing Cardiac Diagnosis in 2025",
    excerpt:
      "The latest breakthroughs in AI-assisted ECG analysis and what it means for your personalized care.",
    image: "/images/blog/blog-3.jpg",
  },
];
