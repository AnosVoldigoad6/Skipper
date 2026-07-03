// Небольшие inline-SVG иконки. Все наследуют цвет через currentColor.

export const SearchIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" strokeLinecap="round" />
    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
  </svg>
);

export const CheckIcon = ({ className = "w-[12px] h-[12px]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
  </svg>
);

export const CloseIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const VideoIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="13" height="12" rx="2.5" />
    <path d="M15 10l6-3v10l-6-3z" />
  </svg>
);

// Логотип-марка (лупа) из вашего лого: круг + синяя ручка
export const LensMark = ({ ringColor = "#0D233B", className = "w-[30px] h-[30px]" }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none">
    <circle cx="17" cy="17" r="12" stroke={ringColor} strokeWidth="4" />
    <line x1="26" y1="26" x2="35" y2="35" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

// Иконки категорий по ключу
const CATEGORY_PATHS = {
  career: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16.5 7.1 19l.9-5.5-4-3.9L9.5 8z" />,
  product: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  code: (
    <>
      <polyline points="8 7 3 12 8 17" />
      <polyline points="16 7 21 12 16 17" />
    </>
  ),
  design: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  hr: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="18" cy="9" r="2.5" />
    </>
  ),
  startup: (
    <>
      <path d="M12 3c3 2 5 5 5 9a5 5 0 01-10 0c0-4 2-7 5-9z" />
      <path d="M9 20h6" />
    </>
  ),
};

export const CategoryIcon = ({ name, className = "w-[24px] h-[24px]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {CATEGORY_PATHS[name]}
  </svg>
);
