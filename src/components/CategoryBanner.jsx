import { getCategory } from '../constants/categories';

export default function CategoryBanner({ categoryKey, className = '' }) {
  const cat = getCategory(categoryKey);

  return (
    <div className={`spx-category-banner relative overflow-hidden ${className}`}>
      <img
        src={cat.image}
        alt=""
        className="spx-img-cover absolute inset-0 w-full h-full"
        loading="lazy"
      />
      <div className="spx-category-banner-overlay absolute inset-0" />
      <div className="relative z-10 flex items-end h-full p-6 md:p-8">
        <div>
          <p className="spx-display text-[10px] text-zinc-500 mb-1">{cat.icon} Categoria</p>
          <h2 className="spx-display text-xl md:text-2xl font-bold text-white">{cat.label}</h2>
          <p className="text-xs text-zinc-400 mt-2 max-w-lg">{cat.description}</p>
        </div>
      </div>
    </div>
  );
}
