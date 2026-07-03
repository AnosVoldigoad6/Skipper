const steps = [
  { n: "1", h: "Опишите задачу", p: "Введите запрос или выберите направление в каталоге." },
  { n: "2", h: "Сравните профили", p: "Компетенции, опыт, рейтинг и темы консультаций — всё на виду." },
  { n: "3", h: "Выберите формат", p: "Звонок, переписка, разбор материалов или серия встреч." },
  { n: "4", h: "Свяжитесь", p: "Получите контакты, а специалист зафиксирует консультацию." },
];

const HowItWorks = () => (
  <section id="how" className="bg-[#0D233B] text-white scroll-mt-[80px]">
    <div className="w-[90%] max-w-[1400px] m-auto py-[76px]">
      <div className="inline-flex items-center gap-[8px] text-[13px] font-medium text-[#7FB0FF] tracking-[0.16em]">
        <span className="w-[16px] h-[16px] rounded-full border-2 border-[#7FB0FF]" />
        КАК ЭТО РАБОТАЕТ
      </div>
      <h2 className="text-[28px] sm:text-[38px] font-bold mt-[14px] mb-[44px] max-w-[16ch]">
        Четыре шага от вопроса до консультации
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
        {steps.map((s) => (
          <div key={s.n}>
            <div className="w-[44px] h-[44px] rounded-full bg-[#7FB0FF]/15 border border-[#7FB0FF]/30 text-[#7FB0FF] font-bold flex items-center justify-center mb-[16px]">
              {s.n}
            </div>
            <h4 className="text-[19px] font-bold mb-[8px]">{s.h}</h4>
            <p className="text-[14px] text-white/70">{s.p}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
