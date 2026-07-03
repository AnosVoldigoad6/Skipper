const bullets = [
  "Опишите компетенции, темы и опыт — всё в одном профиле",
  "Задайте свои форматы и стоимость консультаций",
  "Один аккаунт работает и как эксперт, и как пользователь",
];

const BecomeExpert = () => (
  <section id="experts" className="w-[90%] max-w-[1400px] m-auto py-[84px] scroll-mt-[80px]">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[56px] items-center">
      {/* Текст */}
      <div>
        <div className="inline-flex items-center gap-[8px] text-[13px] font-medium text-[#2563EB] tracking-[0.16em]">
          <span className="w-[16px] h-[16px] rounded-full border-2 border-[#2563EB]" />
          ДЛЯ СПЕЦИАЛИСТОВ
        </div>
        <h2 className="text-[28px] sm:text-[38px] font-bold text-[#0D233B] dark:text-white mt-[14px] mb-[16px] leading-tight">
          Вы эксперт? Получайте заказы на консультации
        </h2>
        <p className="text-[16px] text-[#64748B] dark:text-gray-400 mb-[22px] max-w-[440px]">
          Отметьте при регистрации, что вы специалист, и заполните профиль. Пользователи найдут
          вас в каталоге, а платформа поможет зафиксировать каждую консультацию.
        </p>
        <ul className="flex flex-col gap-[12px] mb-[28px]">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-[11px] text-[15px] text-[#0D233B] dark:text-gray-200">
              <span className="w-[22px] h-[22px] shrink-0 rounded-full bg-[#E8F0FE] dark:bg-[#0D233B] text-[#2563EB] text-[12px] flex items-center justify-center mt-[1px]">✓</span>
              {b}
            </li>
          ))}
        </ul>
        <button className="h-[48px] px-[26px] rounded-[12px] bg-[#2563EB] text-white text-[15px] font-semibold hover:bg-[#1D4ED8] transition-colors">
          Создать профиль специалиста
        </button>
      </div>

      {/* Мок редактора профиля эксперта */}
      <div className="bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-[18px] shadow-[0_24px_60px_-26px_rgba(13,35,59,0.3)] overflow-hidden" aria-hidden="true">
        <div className="flex gap-[6px] p-[12px_16px] bg-[#F5F8FC] dark:bg-[#1b2226] border-b border-gray-200 dark:border-[#3a444a]">
          {["Профиль", "Темы", "Форматы", "Заказы"].map((t, i) => (
            <span key={t} className={`text-[12px] font-semibold px-[12px] py-[6px] rounded-[8px] ${i === 0 ? "bg-[#0D233B] text-white" : "text-[#64748B] dark:text-gray-400"}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="p-[22px]">
          <div className="mb-[16px]">
            <label className="block text-[11px] tracking-[0.1em] uppercase text-[#64748B] dark:text-gray-400 mb-[7px]">Имя и специальность</label>
            <div className="border border-gray-200 dark:border-[#3a444a] rounded-[10px] p-[12px_14px] text-[14px] text-[#0D233B] dark:text-white bg-white dark:bg-[#1b2226]">
              Марина Ковалёва · Продукт-менеджер
            </div>
          </div>
          <div className="mb-[16px]">
            <label className="block text-[11px] tracking-[0.1em] uppercase text-[#64748B] dark:text-gray-400 mb-[7px]">Компетенции — что вы разбираете</label>
            <div className="flex flex-wrap gap-[7px]">
              <span className="text-[12px] font-medium text-[#1D4ED8] dark:text-[#93B4FF] bg-[#E8F0FE] dark:bg-[#0D233B] px-[11px] py-[5px] rounded-full">Продукт-менеджмент</span>
              <span className="text-[12px] font-medium text-[#1D4ED8] dark:text-[#93B4FF] bg-[#E8F0FE] dark:bg-[#0D233B] px-[11px] py-[5px] rounded-full">Карьера</span>
              <span className="text-[12px] font-medium text-[#64748B] dark:text-gray-400 border border-dashed border-gray-300 dark:border-[#3a444a] px-[11px] py-[5px] rounded-full">+ добавить</span>
            </div>
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.1em] uppercase text-[#64748B] dark:text-gray-400 mb-[7px]">Описание опыта</label>
            <div className="border border-gray-200 dark:border-[#3a444a] rounded-[10px] p-[12px_14px] text-[14px] text-[#64748B] dark:text-gray-400 bg-white dark:bg-[#1b2226]">
              8 лет в продуктовых командах, вывела 3 продукта…
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center p-[16px_22px] border-t border-gray-200 dark:border-[#3a444a] bg-[#F5F8FC] dark:bg-[#1b2226]">
          <span className="text-[11px] text-[#64748B] dark:text-gray-400">черновик · виден только вам</span>
          <span className="bg-[#2563EB] text-white text-[13px] font-semibold px-[18px] py-[10px] rounded-[10px]">Опубликовать в каталоге</span>
        </div>
      </div>
    </div>
  </section>
);

export default BecomeExpert;
