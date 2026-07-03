import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LensMark } from "./icons";
import Switcher from "./Switcher";
import LanguageSelect from "./LanguageSelect";

const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const links = [
    { label: t("navbar.categories"), href: "#categories" },
    { label: t("navbar.specialists"), href: "#catalog" },
    { label: t("navbar.how"), href: "#how" },
    { label: t("navbar.experts"), href: "#experts" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#F5F8FC]/85 dark:bg-[#1b2226]/85 backdrop-blur-[12px] border-b border-gray-200 dark:border-[#3a444a]">
      <nav className="w-[90%] max-w-[1400px] m-auto flex items-center justify-between py-[16px]">
        <Link to="/" className="flex items-center gap-[11px]">
          <LensMark ringColor="currentColor" className="w-[30px] h-[30px] text-[#0D233B] dark:text-white" />
          <span className="text-[22px] font-extrabold tracking-tight">
            <span className="text-[#0D233B] dark:text-white">Profi</span>
            <span className="text-[#2563EB]">Finder</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-[30px] text-[15px] font-medium">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#64748B] dark:text-gray-400 hover:text-[#0D233B] dark:hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-[18px]">
          <LanguageSelect />
          <Switcher />

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="hidden sm:block text-[15px] font-semibold text-[#0D233B] dark:text-white"
          >
            {t("navbar.login")}
          </button>

          <a
            href="#catalog"
            className="h-[42px] inline-flex items-center px-[22px] rounded-full bg-[#2563EB] text-white text-[14px] font-semibold hover:bg-[#1D4ED8] transition-colors"
          >
            {t("navbar.findExpert")}
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
