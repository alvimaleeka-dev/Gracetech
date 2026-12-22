import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Clock, Quote, Star } from 'lucide-react';
import {
  BLOG_ARTICLES,
  TESTIMONIALS,
  type BlogArticle,
} from '../data/gracetechData';

interface TestimonialsAndBlogProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export function TestimonialsAndBlog({ onSelectArticle }: TestimonialsAndBlogProps) {
  return (
    <>
      {/* TESTIMONIALS / HAPPY CLIENTS */}
      <section className="bg-slate-50 py-20 sm:py-24 text-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-100 border border-yellow-300 text-amber-800 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
              Happy Clients
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#050B18] tracking-tight">
              What Dubai <span className="text-blue-600">Says About Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative bg-white p-7 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all flex flex-col justify-between"
              >
                <Quote className="w-10 h-10 text-blue-100 absolute top-5 right-5" />
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-[#050B18] text-base">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                    <div className="text-[11px] font-mono text-blue-600 mt-0.5">
                      {item.location}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-700 shrink-0">
                    {item.service}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG / INSIGHTS */}
      <section
        id="blog"
        className="bg-white py-20 sm:py-28 text-slate-900 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                GraceTech Knowledge Base
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#050B18] tracking-tight">
                Latest From Our <span className="text-blue-600">Blog</span>
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Practical maintenance guides from our Dubai engineering leads on saving cooling costs, electrical safety, and steel expansion.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {BLOG_ARTICLES.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => onSelectArticle(post)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#050B18]/85 text-yellow-400 text-[11px] font-mono font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#050B18] group-hover:text-blue-600 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 group-hover:text-[#050B18] transition-colors">
                    Read Full Guide
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
