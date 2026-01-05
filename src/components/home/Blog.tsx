"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    title: "The Rise of Vertical Living in Lagos",
    category: "Architecture",
    date: "Jan 2026",
    img: "/build.jpg"
  },
  {
    title: "Sustainable Materials in Luxury Design",
    category: "Interior",
    date: "Dec 2025",
    img: "/sus.jpg"
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-32 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-gold-600 tracking-[0.4em] uppercase text-xs">Journal</span>
            <h2 className="text-5xl font-serif mt-4 text-charcoal">Latest Insights</h2>
          </div>
          <button className="hidden md:block text-xs uppercase tracking-widest border-b border-charcoal pb-1 hover:text-gold-600 hover:border-gold-600 transition-all">
            Read All Articles
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] overflow-hidden mb-6">
                <img 
                  src={post.img} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={20} className="text-charcoal" />
                </div>
              </div>
              <p className="text-gold-600 text-[10px] uppercase tracking-widest mb-3">{post.category} — {post.date}</p>
              <h3 className="text-2xl font-serif text-charcoal group-hover:text-gold-600 transition-colors">{post.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;