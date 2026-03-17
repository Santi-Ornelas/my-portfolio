import React from 'react';

const storyEmojis = ['💪', '🏃', '📚', '🧬', '🎖️'];

const LifeAndInterests = ({ lifeStories }) => {
  if (!lifeStories || lifeStories.length === 0) return null;

  return (
    <section id="life-and-interests" className="w-full" data-aos="fade-up">

      {/* Section Header */}
      <div className="text-center mb-12">
        <p className="section-eyebrow">Beyond the code</p>
        <h2 className="section-heading">Life &amp; Interests 🌍</h2>
        <div className="section-divider" />
        <p className="dark:text-slate-400 text-slate-600 text-sm mt-4 max-w-xl mx-auto">
          The experiences, challenges, and obsessions that shape who I am outside of work.
        </p>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lifeStories.map((item, i) => (
          <div
            key={i}
            className={`group relative rounded-2xl overflow-hidden dark:border border
              dark:border-slate-700/50 border-slate-200
              dark:hover:border-blue-500/30 hover:border-blue-400/30
              dark:hover:shadow-xl hover:shadow-xl
              dark:hover:shadow-blue-500/10 hover:shadow-blue-100/40
              hover:-translate-y-1 transition-all duration-500
              ${i === 0 ? 'md:col-span-2' : ''}`}
            data-aos="fade-up"
            data-aos-delay={i * 80}
          >
            {/* Image area / placeholder */}
            <div className={`w-full overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-600/20
              flex items-center justify-center ${i === 0 ? 'h-56' : 'h-44'}`}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <span className="text-5xl opacity-60 group-hover:scale-110 transition-transform duration-500">
                  {storyEmojis[i] || '✨'}
                </span>
              )}
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] dark:via-[#0d1224]/80
              via-slate-900/60 to-transparent pointer-events-none" />

            {/* Content overlaid at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-base font-bold text-white mb-1 drop-shadow-lg">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed drop-shadow-md line-clamp-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default LifeAndInterests;
