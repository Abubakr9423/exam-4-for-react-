import React from "react";
import { useTranslation } from "react-i18next";
import img166 from "../assets/фото (5).png";
import igm1 from "../assets/иконка (5).png";
import img2 from "../assets/иконка (7).png";
import img3 from "../assets/иконка (8).png";
import img4 from "../assets/иконка (9).png";
import img5 from "../assets/WhatsApp (2).png";
import img6 from "../assets/вайбер (1).png";
import img7 from "../assets/Telegram (3).png";
import img8 from "../assets/Карта.png";
import img1 from "../assets/иконка (10).png";

const Contact = () => {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <section className="flex items-center justify-evenly mt-20 flex-col gap-10 items-center justify-center 2xl:flex-row">
        <div className="flex flex-col gap-5 items-center">
          <h1 className="2xl:w-[517px] text-[30px] font-[400]">
            {t("contact.ti")}
          </h1>
          <div className="2xl:w-[564px] w-[300px] h-[300px] flex-col 2xl:h-[200px] flex justify-evenly items-center shadow-2xl">
            <div className="flex flex-col items-center">
              <h1 className="font-[400] text-[24px]">{t("contact.t1")}</h1>
              <div className="flex justify-evenly items-start">
                <p>{t("contact.t1")}</p>
                <p>{t("contact.t111")}</p>
              </div>
              <div className="flex justify-evenly">
                <p>{t("contact.t2")}</p>
                <p>{t("contact.t111")}</p>
              </div>
              <p className="text-[16px] font-[600] text-[#CB8734]">
                {t("contact.ts111")}
              </p>
            </div>
            <img src={igm1} alt="" />
          </div>
          <div className="2xl:w-[564px] w-[300px] h-[300px] flex-col 2xl:h-[200px] flex justify-evenly items-center shadow-2xl">
            <div className="flex flex-col items-center">
              <h1 className="font-[400] text-[24px]">{t("contact1.t1")}</h1>
              <div className="flex justify-evenly items-start">
                <p>{t("contact1.t1")}</p>
                <p>{t("contact1.t111")}</p>
              </div>
              <div className="flex justify-evenly">
                <p>{t("contact1.t2")}</p>
                <p>{t("contact1.t111")}</p>
              </div>
              <p className="text-[16px] font-[600] text-[#CB8734]">
                {t("contact1.ts111")}
              </p>
            </div>
            <img src={img2} alt="" />
          </div>

          <div className="2xl:w-[564px] w-[300px] h-[300px] flex-col 2xl:h-[200px] flex justify-evenly items-center shadow-2xl">
            <div className="flex flex-col items-center">
              <h1 className="font-[400] text-[24px]">{t("contact2.t1")}</h1>
              <div className="flex justify-evenly items-start">
                <p>{t("contact2.t1")}</p>
                <p>{t("contact2.t111")}</p>
              </div>
              <div className="flex justify-evenly">
                <p>{t("contact2.t2")}</p>
                <p>{t("contact2.t111")}</p>
              </div>
              <p className="text-[16px] font-[600] text-[#CB8734]">
                {t("contact2.ts111")}
              </p>
            </div>
            <img src={img3} alt="" />
          </div>
          <div className="2xl:w-[564px] w-[300px] h-[300px] flex-col 2xl:h-[200px] flex justify-evenly items-center shadow-2xl">
            <div className="flex flex-col items-center">
              <h1 className="font-[400] text-[24px]">{t("contact3.t")}</h1>
              <div className="flex gap-2">
                <img src={img5} alt="" />
                <img src={img6} alt="" />
                <img src={img7} alt="" />
              </div>
              <p className="text-[16px] font-[600] text-[#CB8734]">
                {t("contact3.t1")}
              </p>
            </div>
            <img src={img4} alt="" />
          </div>
        </div>
        <div>
          <img src={img8} alt="" />
        </div>
      </section>
      <section>
        <h1 className="2xl:w-[517px] text-[30px] font-[700] p-10"> {t("contact4.t")}</h1>
        <div className="flex flex-col 2xl:flex-row  flex-wrap gap-5 ml-30">
          <div className="w-fit 2xl:w-[370px] h-[159px] flex flex-row-reverse items-center gap-5 shadow-2xl p-5">
            <article>
              <h1>{t("contact4.card1")}</h1>
              <p>{t("contact4.card1t")}</p>
            </article>
            <img src={img1} alt="" />
          </div>
          <div className="w-fit 2xl:w-[370px] h-[159px] flex flex-row-reverse items-center gap-5 shadow-2xl p-5">
            <article>
              <h1>{t("contact4.card1")}</h1>
              <p>{t("contact4.card1t")}</p>
            </article>
            <img src={img1} alt="" />
          </div>
          <div className="w-fit 2xl:w-[370px] h-[159px] flex flex-row-reverse items-center gap-5 shadow-2xl p-5">
            <article>
              <h1>{t("contact4.card1")}</h1>
              <p>{t("contact4.card1t")}</p>
            </article>
            <img src={img1} alt="" />
          </div>
          <div className="w-fit 2xl:w-[370px] h-[159px] flex flex-row-reverse items-center gap-5 shadow-2xl p-5">
            <article>
              <h1>{t("contact4.card1")}</h1>
              <p>{t("contact4.card1t")}</p>
            </article>
            <img src={img1} alt="" />
          </div>
        </div>
      </section>
      <section className="bg-white">
        <h1 className="text-[36px] font-[700] w-[367px] 2xl:p-20">
          {t("section7.title")}
        </h1>
        <div className="flex flex-col gap-10 items-center 2xl:flex-row 2xl:justify-evenly mt-20">
          <article className="flex flex-col gap-2 items-start">
            <img src={img166} alt="" />
            <div className="flex flex-col gap-5">
              <p className="w-[365px] text-[20px] font-[400]">
                {t("section7.card1")}
              </p>
              <h1 className="w-[365px] text-[15px] font-[300]">
                {t("section7.card1t")}
              </h1>
            </div>
          </article>
          <article className="flex flex-col gap-2 items-start">
            <img src={img166} alt="" />
            <div className="flex flex-col gap-5">
              <p className="w-[365px] text-[20px] font-[400]">
                {t("section7.card1")}
              </p>
              <h1 className="w-[365px] text-[15px] font-[300]">
                {t("section7.card1t")}
              </h1>
            </div>
          </article>
          <article className="flex flex-col gap-2 items-start">
            <img src={img166} alt="" />
            <div className="flex flex-col gap-5">
              <p className="w-[365px] text-[20px] font-[400]">
                {t("section7.card1")}
              </p>
              <h1 className="w-[365px] text-[15px] font-[300]">
                {t("section7.card1t")}
              </h1>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Contact;
