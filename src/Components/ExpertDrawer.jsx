import { useEffect, useState } from "react";
import { StarIcon, CloseIcon } from "./icons";

const Section = ({ title, children }) => (
  <div className="mb-[26px]">
    <div className="inline-flex items-center gap-[8px] text-[12px] font-semibold text-[#2563EB] tracking-[0.14em] uppercase mb-[12px]">
      <span className="w-[14px] h-[14px] rounded-full border-2 border-[#2563EB]" />
      {title}
    </div>
    {children}
  </div>
);

const ExpertDrawer = ({ expert, onClose }) => {
  const [revealed, setRevealed] = useState(false);
  const isOpen = Boolean(expert);

  // Сбрасываем показ контакта при смене эксперта
  useEffect(() => setRevealed(false), [expert]);

  // Esc + блокировка прокрутки фона
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Затемнение */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#0D233B]/50 backdrop-blur-[3px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Панель */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={expert ? `Профиль: ${expert.name}` : "Профиль специалиста"}
        className={`fixed top-0 right-0 h-full w-full max-w-[520px] z-50 bg-[#F5F8FC] dark:bg-[#1b2226] flex flex-col shadow-[-30px_0_80px_-30px_rgba(13,35,59,0.5)] transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {expert && (
          <>
            {/* Шапка */}
            <div className="relative bg-[#0D233B] text-white p-[26px_30px]">
              <button
                onClick={onClose}
                aria-label="Закрыть"
                className="absolute top-[20px] right-[22px] w-[36px] h-[36px] rounded-[10px] bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <CloseIcon className="w-[16px] h-[16px]" />
              </button>
              <div className="flex items-center gap-[16px]">
                <div
                  className="w-[64px] h-[64px] rounded-full flex items-center justify-center text-white text-[23px] font-bold shrink-0"
                  style={{ backgroundColor: expert.color }}
                >
                  {expert.initials}
                </div>
                <div>
                  <p className="text-[23px] font-extrabold leading-tight tracking-tight">{expert.name}</p>
                  <p className="text-[14px] text-white/70 mt-[4px]">{expert.role}</p>
                  <span className="inline-flex items-center gap-[6px] text-[13px] mt-[8px]">
                    <StarIcon className="w-[14px] h-[14px] text-[#F59E0B]" />
                    {expert.rating} · {expert.reviews} отзывов
                  </span>
                </div>
              </div>
            </div>

            {/* Тело */}
            <div className="flex-1 overflow-y-auto p-[28px_30px]">
              <Section title="О специалисте">
                <p className="text-[15px] leading-relaxed text-[#0D233B] dark:text-gray-200">{expert.bio}</p>
              </Section>

              <Section title="Компетенции">
                <ul className="flex flex-col gap-[10px]">
                  {expert.comp.map((c) => (
                    <li key={c} className="relative pl-[26px] text-[14px] text-[#0D233B] dark:text-gray-200">
                      <span className="absolute left-0 top-[1px] w-[18px] h-[18px] rounded-full bg-[#E8F0FE] dark:bg-[#0D233B] text-[#2563EB] text-[10px] font-bold flex items-center justify-center">✓</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Темы консультаций">
                <div className="flex flex-wrap gap-[8px]">
                  {expert.topicsFull.map((t) => (
                    <span key={t} className="text-[12px] font-medium text-[#1D4ED8] dark:text-[#93B4FF] bg-[#E8F0FE] dark:bg-[#0D233B] px-[11px] py-[5px] rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </Section>

              <Section title="Опыт">
                {expert.exp.map((x) => (
                  <div key={x.rw} className="relative pl-[20px] mb-[16px] border-l-2 border-[#E8F0FE] dark:border-[#0D233B]">
                    <span className="absolute -left-[6px] top-[4px] w-[10px] h-[10px] rounded-full bg-[#2563EB]" />
                    <p className="text-[11px] text-[#1D4ED8] dark:text-[#93B4FF] tracking-wide">{x.yr}</p>
                    <p className="text-[14px] font-bold text-[#0D233B] dark:text-white mt-[2px]">{x.rw}</p>
                    <p className="text-[13px] text-[#64748B] dark:text-gray-400 mt-[2px]">{x.ds}</p>
                  </div>
                ))}
              </Section>

              <Section title="Форматы и стоимость">
                <div className="flex flex-col gap-[10px]">
                  {expert.formats.map((f) => (
                    <div key={f.fn} className="flex justify-between items-center p-[14px_16px] bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-[12px]">
                      <div>
                        <p className="text-[14px] font-semibold text-[#0D233B] dark:text-white">{f.fn}</p>
                        <p className="text-[12px] text-[#64748B] dark:text-gray-400 mt-[2px]">{f.fd}</p>
                      </div>
                      <p className="text-[16px] font-bold text-[#0D233B] dark:text-white whitespace-nowrap">{f.fp}</p>
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            {/* Подвал — получение контактов */}
            <div className="p-[20px_30px] border-t border-gray-200 dark:border-[#3a444a] bg-white dark:bg-[#2c353a]">
              {!revealed ? (
                <button
                  onClick={() => setRevealed(true)}
                  className="w-full h-[48px] rounded-[12px] bg-[#2563EB] text-white text-[15px] font-semibold hover:bg-[#1D4ED8] transition-colors"
                >
                  Получить контакты специалиста
                </button>
              ) : (
                <div className="flex items-center gap-[10px] p-[14px_16px] bg-[#E8F0FE] dark:bg-[#0D233B] border border-[#2563EB] rounded-[12px] text-[14px] font-semibold text-[#0D233B] dark:text-white">
                  <span>Контакт:</span>
                  <span className="text-[#1D4ED8] dark:text-[#93B4FF] font-bold">{expert.contact}</span>
                </div>
              )}
              <p className="text-[12px] text-[#64748B] dark:text-gray-400 mt-[10px] text-center">
                Специалист получит уведомление и зафиксирует консультацию на платформе
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default ExpertDrawer;
