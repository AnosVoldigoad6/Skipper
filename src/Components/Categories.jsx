import { categories } from "../data/catalog";
import { CategoryIcon } from "./icons";

// onPick(topic) — выбрать направление и уйти в каталог
const Categories = ({ onPick }) => (
  <section id="categories" className="w-[90%] max-w-[1400px] m-auto mt-[80px] scroll-mt-[90px]">
    <div className="flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-[8px] text-[13px] font-medium text-[#2563EB] tracking-[0.16em]">
        <span className="w-[16px] h-[16px] rounded-full border-2 border-[#2563EB]" />
        НАПРАВЛЕНИЯ
      </div>
      <h2 className="text-[32px] sm:text-[40px] font-bold text-[#0D233B] dark:text-white mt-[16px] max-w-[700px]">
        Выберите область — найдём в ней лучших
      </h2>
    </div>

    <div className="mt-[36px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[14px]">
      {categories.map((c) => (
        <button
          key={c.topic}
          onClick={() => onPick(c.topic)}
          className="group bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-[16px] p-[22px] text-center transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(13,35,59,0.35)] hover:border-transparent"
        >
          <div className="w-[46px] h-[46px] mx-auto mb-[12px] rounded-[14px] bg-[#E8F0FE] dark:bg-[#0D233B] text-[#2563EB] flex items-center justify-center transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
            <CategoryIcon name={c.icon} />
          </div>
          <p className="text-[14px] font-semibold text-[#0D233B] dark:text-white">{c.nm}</p>
          <p className="text-[12px] text-[#64748B] dark:text-gray-400 mt-[3px]">{c.count}</p>
        </button>
      ))}
    </div>
  </section>
);

export default Categories;
