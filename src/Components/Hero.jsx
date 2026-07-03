import { SearchIcon, CheckIcon } from "./icons";
import { heroAvatars, quickTags } from "../data/catalog";

// query / setQuery — управляемый поиск (состояние живёт в Home)
// onSubmit — прокрутка к каталогу
// onQuickPick(topic) — выбрать тему и уйти в каталог
const Hero = ({ query, setQuery, onSubmit, onQuickPick }) => {
  const api = "http://localhost:3000/";
  const handleKey = (e) => {
    if (e.key === "Enter") onSubmit();
  };

  return (
    <>
      <section className="w-full bg-[#F5F8FC] dark:bg-[#1b2226] pt-[60px] pb-[80px] overflow-hidden">
        <div className="w-[90%] max-w-[1400px] m-auto grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
          {/* Левая колонка */}
          <div>
            <div className="inline-flex items-center gap-[8px] bg-[#E8F0FE] dark:bg-[#2c353a] rounded-full px-[16px] py-[8px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[#2563EB]" />
              <span className="text-[13px] font-medium text-[#2563EB]">
                240+ проверенных экспертов на связи
              </span>
            </div>

            <h1 className="text-[44px] lg:text-[52px] leading-[1.15] font-extrabold text-[#0D233B] dark:text-white mt-[24px]">
              Найдём <span className="text-[#2563EB]">специалиста</span> для
              любой задачи
            </h1>

            <p className="text-[16px] text-[#64748B] dark:text-gray-400 mt-[20px] max-w-[520px]">
              Опишите свой вопрос — от выбора профессии до разбора кейса на
              проекте — и мы подберём эксперта, который уже решал такое.
            </p>

            {/* Строка поиска */}
            <div className="mt-[28px] flex items-center bg-white dark:bg-[#2c353a] rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] pl-[20px] pr-[6px] py-[6px] max-w-[520px] focus-within:ring-2 focus-within:ring-[#2563EB]/40 transition-shadow">
              <SearchIcon className="w-[18px] h-[18px] text-gray-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Например: переход в продакт-менеджмент"
                className="flex-1 bg-transparent outline-none text-[14px] text-[#0D233B] dark:text-white placeholder:text-gray-400 px-[12px]"
              />
              <button
                onClick={onSubmit}
                className="h-[42px] px-[24px] rounded-full bg-[#2563EB] text-white text-[14px] font-medium hover:bg-[#1D4ED8] transition-colors shrink-0"
              >
                Найти
              </button>
            </div>

            {/* Частые запросы */}
            <div className="mt-[16px] flex flex-wrap items-center gap-[10px]">
              <span className="text-[14px] text-[#64748B] dark:text-gray-400">
                Часто ищут:
              </span>
              {quickTags.map((tag) => (
                <button
                  key={tag.label}
                  onClick={() => onQuickPick(tag.topic)}
                  className="text-[13px] text-[#0D233B] dark:text-gray-200 bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-full px-[14px] py-[6px] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* Статистика */}
            <div className="mt-[36px] flex items-center gap-[24px]">
              {[
                ["240+", "специалистов"],
                ["18", "направлений"],
                ["4.9", "средняя оценка"],
              ].map(([n, l], i) => (
                <div key={l} className="flex items-center gap-[24px]">
                  {i > 0 && (
                    <span className="w-[1px] h-[36px] bg-gray-200 dark:bg-[#3a444a]" />
                  )}
                  <div>
                    <p className="text-[24px] font-bold text-[#0D233B] dark:text-white">
                      {n}
                    </p>
                    <p className="text-[13px] text-[#64748B] dark:text-gray-400">
                      {l}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Правая колонка — лупа со специалистами */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border-[3px] border-[#0D233B] dark:border-white flex items-center justify-center">
              <div className="grid grid-cols-3 gap-[14px] p-[30px]">
                {heroAvatars.map((a, i) => (
                  <div key={a.id} className="flex flex-col items-center">
                    <div
                      className={`w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] rounded-full flex items-center justify-center text-white text-[13px] font-semibold ${
                        i % 3 === 0 ? "hero-bob" : ""
                      }`}
                      style={{
                        backgroundColor: a.bg,
                        animationDelay: `${(i % 5) * 0.4}s`,
                      }}
                    >
                      {a.initials}
                    </div>
                    <span className="text-[10px] text-[#64748B] dark:text-gray-400 mt-[6px] whitespace-nowrap">
                      {a.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Плашка: найдено 6 */}
              <div className="absolute -top-[10px] -left-[30px] sm:-left-[50px] bg-white dark:bg-[#2c353a] rounded-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.1)] px-[14px] py-[10px] flex items-center gap-[10px]">
                <span className="w-[22px] h-[22px] rounded-full bg-[#2563EB] flex items-center justify-center shrink-0">
                  <CheckIcon />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0D233B] dark:text-white">
                    Найдено 6
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-gray-400">
                    по вашему запросу
                  </p>
                </div>
              </div>

              {/* Плашка: на связи */}
              <div className="absolute bottom-[30px] -left-[40px] sm:-left-[60px] bg-white dark:bg-[#2c353a] rounded-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.1)] px-[14px] py-[10px] flex items-center gap-[10px]">
                <span className="w-[22px] h-[22px] rounded-full bg-[#2563EB] flex items-center justify-center shrink-0">
                  <CheckIcon />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0D233B] dark:text-white">
                    На связи сейчас
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-gray-400">
                    отвечает за ~2 часа
                  </p>
                </div>
              </div>

              {/* Ручка лупы */}
              <div className="hidden sm:block absolute -bottom-[10px] right-[10px] w-[70px] h-[18px] rounded-full bg-[#2563EB] rotate-[-35deg]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
