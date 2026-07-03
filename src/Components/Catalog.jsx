import { useMemo, useState } from "react";
import { experts, topicFilters, formatFilters } from "../data/catalog";
import ExpertCard from "./ExpertCard";
import ExpertDrawer from "./ExpertDrawer";

const plural = (n) => {
  const m = n % 10, d = n % 100;
  if (m === 1 && d !== 11) return "специалист";
  if (m >= 2 && m <= 4 && (d < 10 || d >= 20)) return "специалиста";
  return "специалистов";
};

const Chip = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    aria-pressed={active}
    className={`text-[14px] font-medium px-[15px] py-[8px] rounded-full border transition-colors ${
      active
        ? "bg-[#0D233B] dark:bg-white text-white dark:text-[#0D233B] border-[#0D233B] dark:border-white"
        : "bg-[#F5F8FC] dark:bg-[#1b2226] text-[#0D233B] dark:text-gray-200 border-gray-200 dark:border-[#3a444a] hover:border-[#2563EB] hover:text-[#2563EB]"
    }`}
  >
    {children}
  </button>
);

// query — текст из строки поиска в Hero (только чтение)
// topic/format — управляемые фильтры (состояние в Home)
const Catalog = ({ query = "", topic, setTopic, format, setFormat }) => {
  const [selected, setSelected] = useState(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return experts.filter((e) => {
      const byTopic = topic === "all" || e.topics.includes(topic);
      const byFormat = format === "all" || e.format === format;
      const byQuery =
        !q ||
        [e.name, e.role, e.short, ...e.tags, ...e.topicsFull]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return byTopic && byFormat && byQuery;
    });
  }, [query, topic, format]);

  return (
    <section id="catalog" className="w-[90%] max-w-[1400px] m-auto pt-[64px] pb-[84px] scroll-mt-[80px]">
      {/* Заголовок */}
      <div className="flex justify-between items-end gap-[24px] flex-wrap mb-[26px]">
        <div>
          <div className="inline-flex items-center gap-[8px] text-[13px] font-medium text-[#2563EB] tracking-[0.16em]">
            <span className="w-[16px] h-[16px] rounded-full border-2 border-[#2563EB]" />
            КАТАЛОГ СПЕЦИАЛИСТОВ
          </div>
          <h2 className="text-[28px] sm:text-[38px] font-bold text-[#0D233B] dark:text-white mt-[12px]">
            Кто готов помочь прямо сейчас
          </h2>
        </div>
        <p className="text-[15px] text-[#64748B] dark:text-gray-400 max-w-[340px]">
          Отфильтруйте по направлению и формату, откройте профиль и договоритесь о консультации.
        </p>
      </div>

      {/* Фильтры */}
      <div className="bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-[16px] p-[18px_20px] mb-[24px] flex flex-col gap-[14px]">
        <div className="flex items-center gap-[10px] flex-wrap">
          <span className="w-[74px] shrink-0 text-[12px] tracking-[0.1em] uppercase text-[#64748B] dark:text-gray-400">Тема</span>
          {topicFilters.map((t) => (
            <Chip key={t.val} active={topic === t.val} onClick={() => setTopic(t.val)}>{t.label}</Chip>
          ))}
        </div>
        <div className="flex items-center gap-[10px] flex-wrap">
          <span className="w-[74px] shrink-0 text-[12px] tracking-[0.1em] uppercase text-[#64748B] dark:text-gray-400">Формат</span>
          {formatFilters.map((f) => (
            <Chip key={f.val} active={format === f.val} onClick={() => setFormat(f.val)}>{f.label}</Chip>
          ))}
        </div>
      </div>

      <p className="text-[13px] text-[#64748B] dark:text-gray-400 mb-[18px]">
        Найдено: {list.length} {plural(list.length)}
      </p>

      {/* Сетка карточек */}
      {list.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
          {list.map((e) => (
            <ExpertCard key={e.id} expert={e} onOpen={setSelected} />
          ))}
        </div>
      ) : (
        <div className="p-[44px] text-center bg-white dark:bg-[#2c353a] border border-dashed border-gray-300 dark:border-[#3a444a] rounded-[16px]">
          <p className="font-bold text-[#0D233B] dark:text-white mb-[6px]">Ничего не нашлось</p>
          <p className="text-[14px] text-[#64748B] dark:text-gray-400">
            По этому сочетанию фильтров специалистов пока нет — снимите один из фильтров, чтобы расширить поиск.
          </p>
        </div>
      )}

      <ExpertDrawer expert={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Catalog;
