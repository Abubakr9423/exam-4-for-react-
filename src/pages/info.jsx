import axios from "axios";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import Footer from "../components/footer";
import img1 from "../assets/иконка (4).png";
import img2 from "../assets/фото (8).png";
import img3 from "../assets/SquareHalf.png";
import img5 from "../assets/фото (9).png";
import img6 from "../assets/фото (10).png";
import img7 from "../assets/фото (11).png";
import img8 from "../assets/фото (12).png";
import img9 from "../assets/фото (13).png";
import img10 from "../assets/фото (14).png";
import img11 from "../assets/фото (15).png";
import img12 from "../assets/фото (16).png";
import img13 from "../assets/иконка13.png";

const Info = () => {
  const { id } = useParams();
  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const [user, setUser] = useState({});
    const { t, i18n } = useTranslation();

  async function getById() {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setUser(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getById();
  }, []);

  return (
    <>
      <div className="flex flex-col items-center gap-5 mt-10">
        <h1 className="text-4xl font-bold">{user?.name}</h1>
        {user?.images?.map((img) => (
          <img
            className="w-[970px] h-[560px]"
            key={img.id}
            src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
            alt=""
          />
        ))}
        <div>
          <div className="w-[370px] h-[290px] bg-white shadow-2xl rounded-[10px] flex flex-col items-center justify-evenly text-center 2xl:absolute 2xl:top-[720px] 2xl:left-[120px] m-auto">
            <p className="w-[244px] text-[30px] font-[400]">
              {user?.description}
            </p>
            <button className="w-[230px] h-[58px] rounded-[4px] bg-[#F39C32] text-white">
              {t("secion1.btn")}
            </button>
          </div>
          <div className="w-[370px] 2xl:ml-50 flex gap-5 flex-col justify-center items-center 2xl:mr-50 mt-20">
            <h1>{t("infoPage.btn")}</h1>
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
        </div>
      </div>
      <section className="w-[300px] h-[590px] flex-col 2xl:flex-row gap-10 mb-70 2xl:w-[1170px] 2xl:h-[540px] bg-white flex justify-evenly mt-20 m-auto ">
        <div className="flex flex-col justify-evenly">
          <div className="flex gap-5 items-center">
            <img src={img1} alt="" />
            <h1 className="w-[250px] text-[24px] font-[400]">
              {t("infoPage.card1")}
            </h1>
          </div>
          <div className="flex gap-5 items-center">
            <img src={img1} alt="" />
            <h1 className="w-[250px] text-[24px] font-[400]">
              {t("infoPage.card2")}
            </h1>
          </div>
          <div className="flex gap-5 items-center">
            <img src={img1} alt="" />
            <h1 className="w-[250px] text-[24px] font-[400]">
              {t("infoPage.card3")}
            </h1>
          </div>
        </div>
        <div className="flex flex-col justify-evenly">
          <img src={img2} alt="" />
          <p className="w-[250px] leading-[2rem] text-[18px] font-[400]">
            {t("infoPage.subtiyle")}
          </p>
        </div>
        <div className="flex flex-col justify-evenly">
          <h1 className="w-[250px] text-[24px] font-[400]">
            {t("infoPage.title2")}
          </h1>
          <div className="flex gap-2 items-center">
            <img src={img3} alt="" />
            <h1 className="w-[250px] text-[14px] font-[400]">
              {t("infoPage.title3")}
            </h1>
          </div>
          <div className="flex gap-2 items-center">
            <img src={img3} alt="" />
            <h1 className="w-[250px] text-[14px] font-[400]">
              {t("infoPage.title3")}
            </h1>
          </div>
          <h1 className="w-[150px] text-[14px] font-[400] leading-[2rem]">
            {t("infoPage.title4")}
          </h1>
        </div>
      </section>
      <section className="hidden 2xl:flex flex-col items-center mb-20">
        <h1 className="font-[700] text-[36px]">{t("info1.t1")}</h1>
        <img src={img5} alt="" />
      </section>
      <section className="hidden 2xl:flex flex-col items-center mb-20">
        <h1 className="font-[700] text-[36px]">{t("info1.t2")}</h1>
        <img src={img6} alt="" />
      </section>
      <section className="flex flex-col items-center mb-20">
        <h1 className="font-[700] text-[36px]">{t("info1.t3")}</h1>
        <div className="flex justify-evenly gap-10 flex-col 2xl:flex-row">
          <img src={img7} alt="" />
          <img src={img8} alt="" />
        </div>
      </section>
      <section className="hidden  2xl:flex flex-col items-center mb-20">
        <h1 className="font-[700] text-[36px]">{t("info1.t4")}</h1>
        <div className="flex justify-evenly gap-10">
          <img src={img9} alt="" />
          <img src={img10} alt="" />
        </div>
      </section>
      <section className="hidden 2xl:flex flex-col items-center mb-20">
        <h1 className="font-[700] text-[36px]">{t("info1.t5")}</h1>
        <img src={img11} alt="" />
      </section>
      <section className="flex flex-col items-center 2xl:flex-row justify-evenly">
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
          <p className="w-[571px] text-[14px] font-[600]">{t("info2.ts")}</p>
        </aside>
        <img src={img12} alt="" />
      </section>
      <section>
        <h1 className="p-10 w-[379px] text-[30px] font-[700]">
          {t("info3.t")}
        </h1>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-10">
            <div className="flex justify-evenly flex-col items-center 2xl:flex-row">
              <div>
                <p className="w-[266px] h-[60px] bg-[#CB8734] text-white flex justify-center items-center">
                  {t("info3.cardt")}
                </p>
                <p>{t("info3.cardts")}</p>
              </div>
              <div className="flex gap-5 flex-col 2xl:flex-row">
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex justify-evenly flex-col items-center 2xl:flex-row">
              <div>
                <p className="w-[266px] h-[60px] bg-[#CB8734] text-white flex justify-center items-center">
                  {t("info3.cardt")}
                </p>
                <p>{t("info3.cardts")}</p>
              </div>
              <div className="flex gap-5 flex-col 2xl:flex-row">
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex justify-evenly flex-col items-center 2xl:flex-row">
              <div>
                <p className="w-[266px] h-[60px] bg-[#CB8734] text-white flex justify-center items-center">
                  {t("info3.cardt")}
                </p>
                <p>{t("info3.cardts")}</p>
              </div>
              <div className="flex gap-5 flex-col 2xl:flex-row">
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
                <article className="w-[270px] h-[162px] rounded-tr-[40px] shadow-2xl flex-col justify-evenly p-5">
                  <img src={img13} alt="" />
                  <p className="w-[191px] text-[16px] font-[300]">
                    {t("info3.c1")}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Info;
