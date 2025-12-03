import React from "react";
import img1 from "../assets/Слайдер.png";
import { useTranslation } from "react-i18next";
import "../App.css";
import img2 from "../assets/Иконка.png";
import img3 from "../assets/Иконка (1).png";
import img4 from "../assets/Иконка (2).png";
import img5 from "../assets/Иконка (3).png";
import img6 from "../assets/фото.png";
import img8 from "../assets/фото (1).png";
import img9 from "../assets/фото (2).png";
import img7 from "../assets/фон (3).png";
import img10 from "../assets/Создание-3D-макета 1.png";
import img11 from "../assets/Слайдер (1).png";
import img12 from "../assets/Rectangle 213.png";
import img13 from "../assets/фото (3).png";
import img14 from "../assets/Group 43.png";
import img15 from "../assets/фото (4).png";
import img16 from "../assets/фото (5).png";
import img17 from "../assets/фото (6).png";
import Footer from "../components/footer";

const Home = () => {
  const { t, i18n } = useTranslation();

  

  return (
    <>
      <div className="flex  flex-col items-center justify-center">
      </div>
      <section className="flex flex-col gap-5 items-center mt-20 text-center 2xl:flex-row justify-evenly 2xl:text-start">
        <aside className="flex flex-col gap-5 items-center 2xl:items-start">
          <h1 className="w-[300px] 2xl:w-[551px] text-[24px] font-[800] 2xl:font-[800] 2xl:text-[38px]">
            {t("secion1.title")}
          </h1>
          <p className="w-[300px] 2xl:w-[551px] text-[15px] font-[400]">
            {t("secion1.subtitle")}
          </p>
          <div className="flex flex-col gap-5 2xl:flex-row items-center">
            <button className="w-[230px] h-[58px] rounded-[4px] bg-[#F39C32] text-white">
              {t("secion1.btn")}
            </button>
            <p className="text-[#F39C32]">{t("secion1.sle")}</p>
          </div>
        </aside>
        <img
          className="w-[300px] h-[246.8292694091797px] 2xl:w-[615px] 2xl:h-[506px]"
          src={img1}
          alt=""
        />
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
      <section className="bg-white flex 2xl:m-auto 2xl:ml-40 2xl:mt-50 ml-12">
        <aside className="bg-white mt-10 absolute flex flex-col gap-10 items-center">
          <div className="flex flex-col gap-10 2xl:flex-row">
            <div className="w-[300px] h-[350px] bg-white flex flex-col justify-evenly rounded-tr-[40px]">
              <img src={img6} alt="" />
              <p className="w-[301px] pl-5 text-[30px] font-[400]">
                {t("section3.card1")}
              </p>
              <p className="w-[301px] pl-5 text-[15px] font-[300]">
                {t("section3.card1t")}
              </p>
              <p className="text-[#CB8734] pl-5 text-[15px] font-[600] ">
                {t("section3.link")}
              </p>
            </div>
            <div className="w-[300px] h-[350px] bg-white flex flex-col justify-evenly rounded-tr-[40px]">
              <img src={img9} alt="" />
              <p className="w-[301px] pl-5 text-[30px] font-[400]">
                {t("section3.card2")}
              </p>
              <p className="w-[301px] pl-5 text-[15px] font-[300]">
                {t("section3.card2t")}
              </p>
              <p className="text-[#CB8734] pl-5 text-[15px] font-[600] ">
                {t("section3.link")}
              </p>
            </div>
          </div>
          <div className="w-[300px] pl-5 h-[420px] bg-white flex flex-col justify-evenly 2xl:w-[770px] 2xl:h-[320px] 2xl:flex-row-reverse 2xl:items-center">
            <img src={img8} alt="" />
            <div>
              <p className="w-[301px] pl-5 text-[30px] font-[400]">
                {t("section3.card3")}
              </p>
              <p className="w-[301px] pl-5 text-[15px] font-[300]">
                {t("section3.card3t")}
              </p>
              <p className="text-[#CB8734] pl-5 text-[15px] font-[600] ">
                {t("section3.link")}
              </p>
            </div>
          </div>
        </aside>
        <img src={img7} alt="" className="hidden 2xl:flex" />
      </section>
      <section className="mt-[1400px] 2xl:mt-20 flex flex-col items-center">
        <h1 className="text-2xl text-center w-[200px] flex justify-center items-center font-bold">
          {t("section4.title")}
        </h1>
        <div className="flex flex-col gap-10 items-center mt-20 2xl:flex-row 2xl:flex-wrap 2xl:justify-center">
          <article className="items-center w-[300px] h-[465px] rounded-[8px] bg-white 2xl:items-start 2xl:pl-5 flex flex-col justify-evenly 2xl:w-[570px] 2xl:h-[324px]">
            <div className="flex items-center gap-10 flex-col-reverse 2xl:flex-row ">
              <h1 className="w-[223px] text-[24px] font-[400]">
                {t("section4.card")}
              </h1>
              <img src={img10} alt="" className="mt-[-50px]" />
            </div>
            <p className="w-[270px] text-[15px] font-[300] 2xl:w-[485px]">
              {t("section4.cardt")}
            </p>
          </article>
          <article className="items-center w-[300px] h-[465px] rounded-[8px] bg-white 2xl:items-start 2xl:pl-5 flex flex-col justify-evenly 2xl:w-[570px] 2xl:h-[324px]">
            <div className="flex items-center gap-10 flex-col-reverse 2xl:flex-row ">
              <h1 className="w-[223px] text-[24px] font-[400]">
                {t("section4.card1")}
              </h1>
              <img src={img10} alt="" className="mt-[-50px]" />
            </div>
            <p className="w-[270px] text-[15px] font-[300] 2xl:w-[485px]">
              {t("section4.card1t")}
            </p>
          </article>
          <article className="items-center w-[300px] h-[465px] rounded-[8px] bg-white 2xl:items-start 2xl:pl-5 flex flex-col justify-evenly 2xl:w-[570px] 2xl:h-[324px]">
            <div className="flex items-center gap-10 flex-col-reverse 2xl:flex-row ">
              <h1 className="w-[223px] text-[24px] font-[400]">
                {t("section4.card2")}
              </h1>
              <img src={img10} alt="" className="mt-[-50px]" />
            </div>
            <p className="w-[270px] text-[15px] font-[300] 2xl:w-[485px]">
              {t("section4.card2t")}
            </p>
          </article>
          <article className="items-center w-[300px] h-[465px] rounded-[8px] bg-white 2xl:items-start 2xl:pl-5 flex flex-col justify-evenly 2xl:w-[570px] 2xl:h-[324px]">
            <div className="flex items-center gap-10 flex-col-reverse 2xl:flex-row ">
              <h1 className="w-[223px] text-[24px] font-[400]">
                {t("section4.card3")}
              </h1>
              <img src={img10} alt="" className="mt-[-50px]" />
            </div>
            <p className="w-[270px] text-[15px] font-[300] 2xl:w-[485px]">
              {t("section4.card3t")}
            </p>
          </article>
        </div>
        <img
          src={img11}
          className="w-[300px] h-[400px] 2xl:w-[1170px] 2xl:h-[520px]"
          alt=""
        />
        <div className="flex flex-col gap-5 2xl:flex-row items-center mt-20">
          <button className="w-[230px] h-[58px] rounded-[4px] bg-[#F39C32] text-white">
            {t("secion1.btn")}
          </button>
          <p className="text-[#F39C32]">{t("secion1.sle")}</p>
        </div>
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
            className="w-[210px] h-[239.26976013183594px] m-auto absolute top-[6080px] left-25 2xl:w-[420.2147216796875px] 2xl:h-[478.7841491699219px] 2xl:top-[3880px] 2xl:left-[570px]"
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
      <div className="flex justify-center items-center mt-20 mb-20">
        <h1 className="text-2xl text-center w-[200px] flex justify-center items-center font-bold">
          {t("section6.title")}
        </h1>
      </div>
      <section className="flex flex-col items-center gap-10 2xl:flex-row 2xl:justify-evenly ">
        <article className="w-[300px] h-[425] rounded-tr-[40px] bg-white p-5 flex flex-col gap-5 2xl:w-[370px] 2xl:h-[650px] 2xl:justify-evenly">
          <img src={img15} alt="" />
          <div>
            <h1 className="font-[400] text-[30px] w-[301px]">
              {t("section6.card1")}
            </h1>
            <p className="w-[281px] text-[15px] font-[300]">
              {t("section6.card1t1")}
            </p>
          </div>
        </article>{" "}
        <article className="w-[300px] h-[425] rounded-tr-[40px] bg-white p-5 flex flex-col gap-5 2xl:w-[370px] 2xl:h-[650px] 2xl:justify-evenly">
          <img src={img15} alt="" />
          <div>
            <h1 className="font-[400] text-[30px] w-[301px]">
              {t("section6.card2")}
            </h1>
            <p className="w-[281px] text-[15px] font-[300]">
              {t("section6.card2t")}
            </p>
          </div>
        </article>
        <article className="w-[300px] h-[425] rounded-tr-[40px] bg-white p-5 flex flex-col gap-5 2xl:w-[370px] 2xl:h-[650px] 2xl:justify-evenly">
          <img src={img15} alt="" />
          <div>
            <h1 className="font-[400] text-[30px] w-[301px]">
              {t("section6.card3")}
            </h1>
            <p className="w-[281px] text-[15px] font-[300]">
              {t("section6.card3t")}
            </p>
          </div>
        </article>
      </section>
      <div className="mt-20">
        <section className="bg-white">
          <h1 className="text-[36px] font-[700] w-[367px] 2xl:p-20">
            {t("section7.title")}
          </h1>
          <div className="flex flex-col gap-10 items-center 2xl:flex-row 2xl:justify-evenly mt-20">
            <article className="flex flex-col gap-2 items-start">
              <img src={img16} alt="" />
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
              <img src={img16} alt="" />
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
              <img src={img16} alt="" />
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
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default Home;
