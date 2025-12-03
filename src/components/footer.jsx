import React from "react";
import { useTranslation } from "react-i18next";
import img2 from "../assets/Telegram (2).png";
import img3 from "../assets/WhatsApp (1).png";
import img4 from "../assets/вайбер.png";
import "../App.css"

const Footer = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex justify-evenly flex-col 2xl:flex-row items-center mt-20">
      <div className="flex justify-evenly flex-col gap-5">
        <div className="2xl:flex  xs:hidden gap-2 hidden">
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
        <div className="flex justify-evenly gap-5 flex-col 2xl:flex-row items-center 2xl:items-start text-center  2xl:text-start">
          <div className="w-[195px]">
            <li>{t("footer.t1")}</li>
            <li>{t("footer.t2")}</li>
            <li>{t("footer.t3")}</li>
            <li>{t("footer.t4")}</li>
          </div>
          <div className="w-[195px]">
            <li>{t("footer.t5")}</li>
            <li>{t("footer.t6")}</li>
            <li>{t("footer.t7")}</li>
            <li>{t("footer.t8")}</li>
            <li>{t("footer.t9")}</li>
          </div>
          <div className="w-[195px]">
            <li>{t("footer.t10")}</li>
            <li>{t("footer.t11")}</li>
            <li>{t("footer.t12")}</li>
            <li>{t("footer.t13")}</li>
            <li>{t("footer.t14")}</li>
            <li>{t("footer.t15")}</li>
            <li>{t("footer.t16")}</li>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex gap-5 items-center flex-col 2xl:flex-row ">
          <p>{t("footer.t17")}</p>
          <p>{t("footer.t18")}</p>
          <button className="w-[230px] h-[58px] rounded-[4px] bg-[#F39C32] text-white">
            {t("secion1.btn")}
          </button>{" "}
        </div>
        <div className="xs:hidden 2xl:flex flex-col gap-2">
          <p className="w-[176px] text-[16px] font-[700]">
            {t("header.subtitle")}
          </p>
          <p className="w-[154px] font-[400] text-[12px]">{t("header.work")}</p>
        </div>
        <div className="xs:hidden 2xl:flex flex-col gap-3">
          <p>{t("header.contact")}</p>
          <div className="flex gap-3">
            <img src={img2} alt="Telegram" />
            <img src={img3} alt="WhatsApp" />
            <img src={img4} alt="Viber" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
