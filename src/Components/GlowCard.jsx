import React from 'react';

const GlowCard = ({ children, identifier }) => {
  return (
    <div
      id={identifier}
      className="dark:bg-[#0e0c29] bg-white dark:border border dark:border-slate-700/50 border-slate-200
        rounded-2xl shadow-sm p-4 transition-all duration-300
        hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]
        dark:hover:border-violet-500/30 hover:border-violet-300/50"
    >
      {children}
    </div>
  );
};

export default GlowCard;
