import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag, ExternalLink, Bot, Sparkles } from 'lucide-react';
import { IBlogPost } from '../types';

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<IBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Fetching 4 latest AI articles to populate 1 Feature + 3 Grid items
        const response = await fetch('https://dev.to/api/articles?tag=ai&per_page=4');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (error) return null;

  const featuredPost = posts[0];
  const recentPosts = posts.slice(1);

  return (
    <section id="blog" className="py-24 bg-dark-950 relative border-t border-slate-900 scroll-mt-20">
       {/* Decorative Background Elements */}
       <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20">
                <Sparkles className="w-3 h-3" />
                INTELLIGENCE HUB
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
               Insights <span className="text-slate-600">/</span> AI
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Explore the frontiers of Artificial Intelligence. Curated technical deep dives, news, and future-gazing editorials.
            </p>
          </div>
          <a 
            href="https://dev.to/t/ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 transition-all border border-slate-700 hover:border-slate-600 group shadow-lg"
          >
            View Article Archive <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="md:col-span-3 bg-slate-900 rounded-2xl overflow-hidden h-96 animate-pulse border border-slate-800"></div>
             {[1,2,3].map((i) => (
                <div key={i} className="bg-slate-900 rounded-2xl overflow-hidden h-80 animate-pulse border border-slate-800"></div>
             ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Featured Post (Full Width) */}
            {featuredPost && (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-3 group relative grid grid-cols-1 md:grid-cols-2 bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-brand-500/40 transition-all duration-300 shadow-2xl hover:shadow-brand-500/10"
              >
                <div className="relative h-64 md:h-auto overflow-hidden">
                  {featuredPost.cover_image ? (
                    <img 
                      src={featuredPost.cover_image} 
                      alt={featuredPost.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-900 to-slate-800 flex items-center justify-center">
                       <Bot className="w-20 h-20 text-brand-500/20" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                     <span className="px-3 py-1 bg-white/90 text-brand-900 text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
                        FEATURED
                     </span>
                  </div>
                </div>
                
                <div className="p-8 md:p-12 flex flex-col justify-center">
                   <div className="flex gap-2 mb-4">
                      {featuredPost.tag_list.slice(0,3).map(tag => (
                        <span key={tag} className="text-xs font-medium text-brand-400">#{tag}</span>
                      ))}
                   </div>
                   <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-brand-400 transition-colors">
                      <a href={featuredPost.url} target="_blank" rel="noopener noreferrer">
                        {featuredPost.title}
                      </a>
                   </h3>
                   <p className="text-slate-400 mb-6 text-lg line-clamp-3">
                      {featuredPost.description}
                   </p>
                   
                   <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-800">
                      <div className="flex items-center gap-3">
                         <img src={featuredPost.user.profile_image_90} className="w-10 h-10 rounded-full border-2 border-slate-800" alt={featuredPost.user.name} />
                         <div>
                            <p className="text-sm font-semibold text-white">{featuredPost.user.name}</p>
                            <p className="text-xs text-slate-500">{featuredPost.readable_publish_date}</p>
                         </div>
                      </div>
                      <a href={featuredPost.url} target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-500 rounded-full text-white hover:bg-brand-400 transition-colors shadow-lg shadow-brand-500/20">
                         <ArrowRight className="w-5 h-5" />
                      </a>
                   </div>
                </div>
              </motion.article>
            )}

            {/* Grid Posts */}
            {recentPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5"
              >
                <div className="relative h-48 overflow-hidden">
                  {post.cover_image ? (
                    <img 
                      src={post.cover_image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-900/50 to-slate-900 flex items-center justify-center">
                      <Bot className="w-12 h-12 text-brand-500/30" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1">
                    <span className="text-[10px] font-bold px-2 py-1 rounded bg-black/50 text-white backdrop-blur-md">
                      AI
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 leading-snug group-hover:text-brand-400 transition-colors">
                    <a href={post.url} target="_blank" rel="noopener noreferrer">
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-slate-500 mt-4 pt-4 border-t border-slate-800/50">
                    <div className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-brand-500"></span>
                       <span>{post.readable_publish_date}</span>
                    </div>
                    <a href={post.url} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-300 font-medium flex items-center gap-1">
                       Read <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};