import React from "react";
import img1 from "../assets/Group 36 (1).png";
import img2 from "../assets/Telegram (2).png";
import img3 from "../assets/WhatsApp (1).png";
import img4 from "../assets/вайбер.png";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import i18n from "./../../i18n";
import { Button } from "@mui/material";
import { useTheme } from "./ThemeProvider";


const Header = () => {
  const { t, i18n } = useTranslation();

  const Lang = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const { theme, setTheme } = useTheme();
  const handleToggle = () => {
    if (theme === "light") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("light");
    } else {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      setTheme(systemTheme);
    }
  };
  return (
    <div>
      <div className="p-10 gap-5 flex justify-evenly items-center flex-wrap">
        <img src={img1} alt="Logo" />
        <p className="xs:hidden 2xl:block w-[255px] text-[13px] font-[600]">
          {t("header.company")}
        </p>
        <div className="xs:hidden 2xl:flex flex-col gap-3">
          <p>{t("header.contact")}</p>
          <div className="flex gap-3">
            <img src={img2} alt="Telegram" />
            <img src={img3} alt="WhatsApp" />
            <img src={img4} alt="Viber" />
          </div>
        </div>
        <div className="xs:hidden 2xl:flex flex-col gap-2">
          <p className="w-[176px] text-[16px] font-[700]">
            {t("header.subtitle")}
          </p>
          <p className="w-[154px] font-[400] text-[12px]">{t("header.work")}</p>
        </div>
        <div className="xs:hidden 2xl:flex flex-col items-center gap-2 justify-center">
          <button className="w-[160px] h-[46px] bg-[#F39C32] rounded-[4px] text-white">
            {t("header.btn")}
          </button>
          <p className="w-[135px] font-[400] text-center text-[11px]">
            {t("header.btntitle")}
          </p>
        </div>
        <div>
          <select
            value={i18n.language}
            onChange={Lang}
            style={{
              padding: "0.5rem",
              borderRadius: "6px",
              fontSize: "1.5rem",
            }}
          >
            <option value="en">🇺🇸</option>
            <option value="ru">🇷🇺</option>
            <option value="tj">🇹🇯</option>
          </select>
        </div>
        <Button onClick={handleToggle}>
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </Button>
      </div>
      <div className="flex justify-evenly items-center">
        <div className="2xl:flex  xs:hidden gap-2">
          <button className="w-[203px] h-[72px] rounded-[8px] bg-[#3D1E19] text-white space-y-5">
            {t("header.btn1")}
          </button>
          <button className="w-[203px] h-[72px] rounded-[8px] bg-[#3D1E19] text-white space-y-5">
            {t("header.btn3")}
          </button>{" "}
          <button className="w-[203px] h-[72px] rounded-[8px] bg-[#3D1E19] text-white space-y-5">
            {t("header.btn3")}
          </button>
        </div>
        <div className="flex gap-5">
          <Link to="/">{t("header.link1")}</Link>
          <Link to="/catalog">{t("header.link2")}</Link>
          <Link to="/single">{t("header.link4")}</Link>
          <Link to="/contact">{t("header.link5")}</Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
