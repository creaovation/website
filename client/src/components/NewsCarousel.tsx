import { useState, useEffect } from 'react';
import { getFeaturedArticles } from '@/lib/blog-data';
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { AnimateIn } from './AnimateIn';

export default function NewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const articles = getFeaturedArticles();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [articles.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % articles.length);
  };

  if (articles.length === 0) return null;

  const currentArticle = articles[currentIndex];

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <div className="mb-8">
            <span
              className="inline-block px-4 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}
            >
              LATEST INSIGHTS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-slate-900">
              Thought Leadership & Updates
            </h2>
          </div>
        </AnimateIn>

        <AnimateIn delay={100}>
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200">
            {/* Main Carousel */}
            <div className="grid md:grid-cols-2 gap-0 min-h-96">
              {/* Image */}
              <div className="relative overflow-hidden bg-slate-200 h-96 md:h-auto">
                <img
                  src={currentArticle.image}
                  alt={currentArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor:
                          currentArticle.category === 'thought-leadership'
                            ? 'rgba(236, 72, 153, 0.1)'
                            : currentArticle.category === 'venture-update'
                            ? 'rgba(59, 130, 246, 0.1)'
                            : currentArticle.category === 'technology'
                            ? 'rgba(168, 85, 247, 0.1)'
                            : 'rgba(34, 197, 94, 0.1)',
                        color:
                          currentArticle.category === 'thought-leadership'
                            ? '#ec4899'
                            : currentArticle.category === 'venture-update'
                            ? '#3b82f6'
                            : currentArticle.category === 'technology'
                            ? '#a855f7'
                            : '#22c55e',
                      }}
                    >
                      {currentArticle.category.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="text-sm text-slate-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {currentArticle.readTime} min read
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    {currentArticle.title}
                  </h3>

                  <p className="text-slate-600 text-lg mb-6">
                    {currentArticle.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {currentArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-200 text-slate-700 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {currentArticle.author}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(currentArticle.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <a
                    href="/blog"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200"
                    style={{
                      backgroundColor: '#ec2851',
                      color: '#ffffff',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    →
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-6 right-6 flex items-center gap-3 z-10">
              <button
                onClick={goToPrevious}
                className="p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 shadow-lg"
                aria-label="Previous article"
              >
                <ChevronLeft className="w-5 h-5 text-slate-900" />
              </button>
              <button
                onClick={goToNext}
                className="p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 shadow-lg"
                aria-label="Next article"
              >
                <ChevronRight className="w-5 h-5 text-slate-900" />
              </button>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-6 left-6 flex items-center gap-2 z-10">
              {articles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="transition-all duration-300"
                  style={{
                    width: currentIndex === index ? '24px' : '8px',
                    height: '8px',
                    backgroundColor:
                      currentIndex === index ? '#ec2851' : 'rgba(255, 255, 255, 0.5)',
                    borderRadius: '4px',
                  }}
                  aria-label={`Go to article ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* View All Button */}
        <AnimateIn delay={200}>
          <div className="mt-8 text-center">
            <a
              href="/blog"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold transition-all duration-200"
              style={{
                backgroundColor: '#1e293b',
                color: '#ffffff',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              View All Articles →
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
