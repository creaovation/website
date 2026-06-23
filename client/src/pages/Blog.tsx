import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { blogArticles, categories, searchArticles, getArticlesByCategory } from '@/lib/blog-data';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { AnimateIn } from '@/components/AnimateIn';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    let articles = selectedCategory === 'all' 
      ? blogArticles 
      : getArticlesByCategory(selectedCategory);
    
    if (searchQuery.trim()) {
      articles = articles.filter((article) =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return articles;
  }, [selectedCategory, searchQuery]);

  const featuredArticles = blogArticles.filter((article) => article.featured);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <div className="mb-8">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}
              >
                INSIGHTS & UPDATES
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900">
                Thought Leadership & Venture Updates
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                Explore our latest insights on venture building, technology trends, and industry opportunities.
              </p>
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <div className="px-4 py-16 border-t border-slate-200">
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <h2 className="text-3xl font-bold mb-12 text-slate-900">Featured</h2>
            </AnimateIn>
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {featuredArticles.map((article, index) => (
                <AnimateIn key={article.id} delay={index * 100}>
                  <a
                    href={`#article-${article.id}`}
                    className="group block h-full"
                  >
                    <div className="h-full flex flex-col rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:shadow-lg">
                      <div className="h-48 overflow-hidden bg-slate-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-4 mb-3 text-sm text-slate-500">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                              backgroundColor:
                                article.category === 'thought-leadership'
                                  ? 'rgba(236, 72, 153, 0.1)'
                                  : article.category === 'venture-update'
                                  ? 'rgba(59, 130, 246, 0.1)'
                                  : article.category === 'technology'
                                  ? 'rgba(168, 85, 247, 0.1)'
                                  : 'rgba(34, 197, 94, 0.1)',
                              color:
                                article.category === 'thought-leadership'
                                  ? '#ec4899'
                                  : article.category === 'venture-update'
                                  ? '#3b82f6'
                                  : article.category === 'technology'
                                  ? '#a855f7'
                                  : '#22c55e',
                            }}
                          >
                            {categories.find((c) => c.id === article.category)?.label}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {article.readTime} min read
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-slate-700 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-slate-600 mb-4 flex-1">{article.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="w-4 h-4" />
                            {new Date(article.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </div>
                          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                        </div>
                      </div>
                    </div>
                  </a>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="px-4 py-12 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <div className="mb-8">
              <Input
                type="text"
                placeholder="Search articles by title, topic, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              />
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    backgroundColor:
                      selectedCategory === category.id ? '#1e293b' : '#f1f5f9',
                    color: selectedCategory === category.id ? '#ffffff' : '#475569',
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <AnimateIn key={article.id} delay={index * 50}>
                  <a
                    href={`#article-${article.id}`}
                    className="group block h-full"
                  >
                    <div className="h-full flex flex-col rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden bg-slate-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="px-2 py-1 rounded text-xs font-semibold"
                            style={{
                              backgroundColor:
                                article.category === 'thought-leadership'
                                  ? 'rgba(236, 72, 153, 0.1)'
                                  : article.category === 'venture-update'
                                  ? 'rgba(59, 130, 246, 0.1)'
                                  : article.category === 'technology'
                                  ? 'rgba(168, 85, 247, 0.1)'
                                  : 'rgba(34, 197, 94, 0.1)',
                              color:
                                article.category === 'thought-leadership'
                                  ? '#ec4899'
                                  : article.category === 'venture-update'
                                  ? '#3b82f6'
                                  : article.category === 'technology'
                                  ? '#a855f7'
                                  : '#22c55e',
                            }}
                          >
                            {categories.find((c) => c.id === article.category)?.label}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime} min
                          </span>
                        </div>
                        <h3 className="text-lg font-bold mb-2 text-slate-900 group-hover:text-slate-700 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-4 flex-1 line-clamp-2">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(article.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                          <span className="text-xs font-medium text-slate-600">
                            {article.author}
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </AnimateIn>
              ))}
            </div>
          ) : (
            <AnimateIn>
              <div className="text-center py-16">
                <p className="text-xl text-slate-600 mb-4">No articles found.</p>
                <p className="text-slate-500">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            </AnimateIn>
          )}
        </div>
      </div>
    </div>
  );
}
