import { LensMark } from "./icons";

const cols = [
  { h: "Платформа", links: [["Категории", "#categories"], ["Специалисты", "#catalog"], ["Как это работает", "#how"]] },
  { h: "Специалистам", links: [["Стать экспертом", "#experts"], ["Условия работы", "#"], ["Выплаты", "#"]] },
  { h: "Поддержка", links: [["Помощь", "#"], ["Контакты", "#"], ["Правила", "#"]] },
];

const Footer = () => (
  <footer className="bg-[#0D233B] text-white/70">
    <div className="w-[90%] max-w-[1400px] m-auto ">
      <div className="flex items-center justify-between sm:grid-cols-2 lg:grid-cols-4 gap-[32px] pt-[56px] pb-[40px]">
        <div>
          <div className="flex items-center gap-[11px]">
            <LensMark ringColor="#ffffff" className="w-[30px] h-[30px]" />
            <span className="text-[22px] font-extrabold tracking-tight text-white">
              Profi<span className="text-[#2563EB]">Finder</span>
            </span>
          </div>
          <p className="text-[14px] mt-[14px] max-w-[30ch]">
            Найдём специалиста для любой задачи — от карьеры до сложного кейса на проекте.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h5 className="text-white text-[14px] font-bold mb-[14px]">{c.h}</h5>
            {c.links.map(([label, href]) => (
              <a key={label} href={href} className="block text-[14px] mb-[10px] hover:text-[#7FB0FF] transition-colors">
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-[20px] flex justify-between flex-wrap gap-[12px] text-[13px]">
        <span>© 2025 ProfiFinder</span>
        <span className="text-[11px] tracking-[0.08em] text-white/50">УЧЕБНЫЙ ПРОТОТИП · UI-ШАБЛОН</span>
      </div>
    </div>
  </footer>
);

export default Footer;
