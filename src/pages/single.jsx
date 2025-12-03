import React from "react";
import { useTranslation } from "react-i18next";
import img17 from "../assets/Слайдер (2).png";
import img12 from "../assets/Rectangle 213.png";
import img13 from "../assets/фото (3).png";
import img14 from "../assets/Group 43.png";
import img2 from "../assets/Иконка.png";
import img3 from "../assets/Иконка (1).png";
import img4 from "../assets/Иконка (2).png";
import img5 from "../assets/Иконка (3).png";
import img122 from "../assets/фото (16).png";
import img from "../assets/фон (4).png";
import img7 from "../assets/фон (5).png";
import img8 from "../assets/фон (6).png";
import img166 from "../assets/фото (5).png";
import img177  from "../assets/фото (6).png";

const Single = () => {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <section className="flex flex-col justify-evenly mt-10 items-center text-center 2xl:flex-row 2xl:gap-40 2xl:mb-20 2xl:text-start bg-white mt-20">
        <aside className="flex flex-col gap-5 items-center 2xl:items-start">
          <p className="text-[36px] font-[700] w-[234px] 2xl:w-[467px]">
            {t("section8.subtitle")}
          </p>
          <h1 className="text-[15px] font-[300] w-[300px] 2xl:w-[535px]">
            {t("section8.title")}
          </h1>
        </aside>
        <img src={img17} alt="" />
      </section>

      <section className="bg-white mt-20 flex flex-col items-center">
        <h1 className="text-2xl text-center w-[200px] flex justify-center items-center font-bold">
          {t("section5.title")}
        </h1>
        <div>
          <img
            className="w-[300px] h-[200px] m-auto 2xl:w-[1170px] 2xl:h-[420px]"
            src={img12}
            alt=""
          />
          <img
            className="w-[210px] h-[239.26976013183594px] m-auto absolute top-[1130px] left-25 2xl:w-[420.2147216796875px] 2xl:h-[478.7841491699219px] 2xl:top-[826px] 2xl:left-[570px]"
            src={img13}
            alt=""
          />
          <div className="w-[300px] h-[210px] rounded-[8px] shadow-2xl p-5 flex flex-col items-center text-center justify-evenly relative top-[-20px] z-[2] 2xl:w-[570px] 2xl:h-[190px] 2xl:flex-row 2xl:left-[270px]">
            <img src={img14} alt="" />
            <div>
              <h1 className="w-[270px] h-[48px] text-[18px] font-[400]">
                {t("section5.card1")}
              </h1>
              <p className="w-[256px] text-[14px] font-[300]">
                {t("section5.card1t")}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 items-center text-center 2xl:flex-row 2xl:items-center">
          <article className="flex flex-col gap-2 text-center items-center">
            <h1 className="w-[300px] border-b-2 pb-2 text-[60px] font-[36px] text-[#CB8734]">
              {t("section51.card1")}
            </h1>
            <p className="w-[231px] text-[16px] pt-2 font-[300]">
              {t("section51.card1t")}
            </p>
          </article>
          <article className="flex flex-col gap-2 text-center items-center">
            <h1 className="w-[300px] border-b-2 pb-2 text-[60px] font-[36px] text-[#CB8734]">
              {t("section51.card2")}
            </h1>
            <p className="w-[231px] text-[16px] pt-2 font-[300]">
              {t("section51.card2t")}
            </p>
          </article>
          <article className="flex flex-col gap-2 text-center items-center">
            <h1 className="w-[300px] border-b-2 pb-2 text-[60px] font-[36px] text-[#CB8734]">
              {t("section51.card3")}
            </h1>
            <p className="w-[231px] text-[16px] pt-2 font-[300]">
              {t("section51.card3t")}
            </p>
          </article>
        </div>
      </section>
      <section className="w-[300px] m-auto mt-20 flex flex-col gap-5 justify-evenly items-center h-[1000px] text-center bg-white 2xl:w-[1170px] transition-[1s] p-5 2xl:h-[400px] hover:scale-[1.1] hover:shadow-2xl">
        <h1 className="text-2xl font-bold">{t("section2.title")}</h1>
        <div className="flex flex-col 2xl:flex-row justify-evenly gap-6 2xl:gap-25">
          <article className="flex flex-col gap-5 items-center">
            <img src={img2} alt="" />
            <p className="w-[171px] font-[700] text-[15px]">
              {t("section2.card1t")}
            </p>
            <p className="w-[171px] font-[300] text-[15px]">
              {t("section2.card1s")}
            </p>
          </article>
          <article className="flex flex-col gap-5 items-center">
            <img src={img3} alt="" />
            <p className="w-[171px] font-[700] text-[15px]">
              {t("section2.card2t")}
            </p>
            <p className="w-[171px] font-[300] text-[15px]">
              {t("section2.card2s")}
            </p>
          </article>
          <article className="flex flex-col gap-5 items-center">
            <img src={img4} alt="" />
            <p className="w-[171px] font-[700] text-[15px]">
              {t("section2.card3t")}
            </p>
            <p className="w-[171px] font-[300] text-[15px]">
              {t("section2.card3s")}
            </p>
          </article>
          <article className="flex flex-col gap-5 items-center">
            <img src={img5} alt="" />
            <p className="w-[171px] font-[700] text-[15px]">
              {t("section2.card4t")}
            </p>
            <p className="w-[171px] font-[300] text-[15px]">
              {t("section2.card4s")}
            </p>
          </article>
        </div>
      </section>
      <section className="flex flex-col items-center 2xl:flex-row 2xl:justify-evenly gap-5 mt-10  justify-center">
        <aside className="flex flex-col gap-5">
          <h1 className="w-[379px] text-[30px] font-[400]">{t("info2.t")}</h1>
          <div>
            <div className="flex gap-2 flex-col 2xl:flex-row">
              <input
                type="text"
                className="w-[230px] h-[58px] 2xl:w-[440px] 2xl:h-[58px] border"
                placeholder="+38 XXX XXX XX XX"
              />
              <button className="w-[230px] h-[58px] rounded-[4px] bg-[#F39C32] text-white">
                {t("secion1.btn")}
              </button>
            </div>
          </div>
        </aside>
        <img src={img122} alt="" />
      </section>

      <section className="flex flex-col items-center gap-5">
        <h1 className="text-[36px] font-[700] w-[234px] 2xl:w-[467px]">
          {t("singlepage.t")}
        </h1>
        <div className="flex flex-col 2xl:flex-row justify-evenly gap-10">
          <img src={img7} alt="" />
          <img src={img8} alt="" />
          <img src={img} alt="" />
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

export default Single;
