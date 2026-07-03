import { StarIcon, VideoIcon } from "./icons";

const ExpertCard = ({ expert, onOpen }) => {
  const open = () => onOpen(expert);
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={onKey}
      aria-label={`Профиль: ${expert.name}`}
      className="group bg-white dark:bg-[#2c353a] border border-gray-200 dark:border-[#3a444a] rounded-[18px] p-[22px] flex flex-col cursor-pointer transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(13,35,59,0.4)] hover:border-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
    >
      {/* Шапка */}
      <div className="flex items-start gap-[14px]">
        <div className="relative shrink-0">
          <div
            className="w-[54px] h-[54px] rounded-full flex items-center justify-center text-white text-[19px] font-bold"
            style={{ backgroundColor: expert.color }}
          >
            {expert.initials}
          </div>
          <span className="absolute -bottom-[1px] -right-[1px] w-[15px] h-[15px] rounded-full bg-[#2563EB] border-[2.5px] border-white dark:border-[#2c353a]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[17px] font-bold text-[#0D233B] dark:text-white leading-tight">{expert.name}</p>
          <p className="text-[13px] text-[#64748B] dark:text-gray-400 mt-[2px]">{expert.role}</p>
          <span className="inline-flex items-center gap-[5px] text-[13px] font-medium text-[#0D233B] dark:text-white mt-[6px]">
            <StarIcon className="w-[14px] h-[14px] text-[#F59E0B]" />
            {expert.rating}
            <span className="text-[#64748B] dark:text-gray-400">· {expert.reviews} отзывов</span>
          </span>
        </div>
      </div>

      <div className="h-[1px] bg-gray-200 dark:bg-[#3a444a] my-[16px]" />

      {/* Теги */}
      <div className="flex flex-wrap gap-[7px] mb-[14px]">
        {expert.tags.map((t) => (
          <span key={t} className="text-[12px] font-medium text-[#1D4ED8] dark:text-[#93B4FF] bg-[#E8F0FE] dark:bg-[#0D233B] px-[11px] py-[5px] rounded-full">
            {t}
          </span>
        ))}
      </div>

      <p className="text-[14px] text-[#64748B] dark:text-gray-400 flex-1 mb-[16px]">{expert.short}</p>

      {/* Подвал */}
      <div className="flex items-center justify-between gap-[10px] pt-[14px] border-t border-gray-200 dark:border-[#3a444a]">
        <span className="flex items-center gap-[7px] text-[13px] text-[#64748B] dark:text-gray-400">
          <VideoIcon className="w-[15px] h-[15px] text-[#2563EB]" />
          {expert.fmtLabel}
        </span>
        <span className="text-[17px] font-bold text-[#0D233B] dark:text-white whitespace-nowrap">
          {expert.price} ₽<span className="text-[12px] font-medium text-[#64748B] dark:text-gray-400"> {expert.per}</span>
        </span>
      </div>
    </article>
  );
};

export default ExpertCard;
