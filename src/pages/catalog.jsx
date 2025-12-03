import React from "react";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import img1 from "../assets/фото (7).png";
import { Link } from "react-router-dom";

const Catalog = () => {
  const { t, i18n } = useTranslation();
  let api = "https://to-dos-api.softclub.tj/api/to-dos";
  let imgapi = "https://to-dos-api.softclub.tj/images/";

  let [users, setusers] = useState([]);

  async function get() {
    try {
      let { data } = await axios.get(api);
      setusers(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  const [openadd, setOpenadd] = useState(false);
  const [openadd1, setOpenadd1] = useState(false);

  const handleClickOpenadd = () => {
    setOpenadd(true);
  };

  const handleClickOpenadd1 = () => {
    setOpenadd1(true);
  };

  const handleCloseadd = () => {
    setOpenadd(false);
  };

  const handleCloseadd1 = () => {
    setOpenadd1(false);
  };

  async function adduser(e) {
    e.preventDefault();

    let formdata = new FormData();
    formdata.append("name", e.target["addname"].value);
    formdata.append("description", e.target["adddesc"].value);
    let imgadd = e.target["addimg"].files;

    for (let i = 0; i < imgadd.length; i++) {
      formdata.append("images", imgadd[i]);
    }
    try {
      await axios.post(api, formdata);
      get();
      handleCloseadd();
    } catch (error) {
      console.error(error);
    }
  }

  let [idx2, setidx2] = useState(null);

  async function addimg(e) {
    e.preventDefault();

    let formdata = new FormData();

    let imgadd = e.target["addimg"].files;
    for (let i = 0; i < imgadd.length; i++) {
      formdata.append("images", imgadd[i]);
    }
    try {
      await axios.post(
        `https://to-dos-api.softclub.tj/api/to-dos/${idx2}/images`,
        formdata
      );
      get();
      handleCloseadd1();
    } catch (error) {
      console.error(error);
    }
  }

  async function edituser() {
    try {
      await axios.put(api, { id: idx, name: editname, description: editdesc });
      get();
      handleClose();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteuser(id) {
    try {
      await axios.delete(`${api}?id=${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  async function delteimg(id) {
    try {
      await axios.delete(`${api}/images/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  let api1 = "https://to-dos-api.softclub.tj/completed?id=";

  async function checkboxstatus(users) {
    try {
      await axios.put(`${api1}${users.id}`, {
        ...users,
        isCompleted: !users.isCompleted,
      });
      get();
    } catch (error) {
      console.error(error);
    }
  }

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    get();
  }, []);

  let [addmodal, setaddmodal] = useState(false);

  let [editname, seteditname] = useState("");
  let [editdesc, seteditdesc] = useState("");
  let [idx, setidx] = useState(null);

  const [open2, setOpen2] = useState(false);

  const handleClickOpen2 = () => {
    setOpen2(true);
  };

  const handleClose2 = () => {
    setOpen2(false);
  };

  let [users2, setusers2] = useState([]);

  async function getbyid(id) {
    try {
      let { data } = await axios.get(`${api}/${id}`);
      setusers2(data.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <div className="bg-white flex justify-evenly gap-50 mt-20 pt-10">
        <div className="hidden 2xl:flex flex-col gap-5 p-5 ">
          <h1>{t("catalog.title")}</h1>
          <h1>Подкатегория</h1>
          <div className="w-[210px]">
            <h1 className="font-bold">{t("catalog.t1t")}</h1>
            <h1 className="tracking-wide leading-[2rem]">{t("catalog.t1")}</h1>
          </div>
          <div className="w-[210px]">
            <h1 className="font-bold">{t("catalog.tt2")}</h1>
            <h1 className="tracking-wide leading-[3rem]">{t("catalog.t2")}</h1>
          </div>
          <div className="w-[210px]">
            <h1 className="font-bold">{t("catalog.tt3")}</h1>
            <h1 className="tracking-wide leading-[3rem]">{t("catalog.t3")}</h1>
          </div>
        </div>
        <div>
          <Button variant="outlined" onClick={handleClickOpenadd}>
            add new user
          </Button>
          <Dialog
            open={openadd}
            onClose={handleCloseadd}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">{"Add new user"}</DialogTitle>
            <DialogContent>
              <form onSubmit={(e) => adduser(e)}>
                <input name="addname" className="border" type="text" />
                <input name="adddesc" className="border" type="text" />
                <input name="addimg" type="file" multiple />
                <button type="submit">save</button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog
            open={openadd1}
            onClose={handleCloseadd1}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">{"Add new user"}</DialogTitle>
            <DialogContent>
              <form onSubmit={(e) => addimg(e)}>
                <input name="addimg" type="file" multiple />
                <button type="submit">save</button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">{"edit user?"}</DialogTitle>
            <DialogContent>
              <input
                type="text"
                value={editname}
                onChange={(e) => seteditname(e.target.value)}
                placeholder="name"
              />
              <input
                type="text"
                value={editdesc}
                onChange={(e) => seteditdesc(e.target.value)}
                placeholder="desc"
              />
              <button onClick={edituser}>update</button>
            </DialogContent>
          </Dialog>
          {addmodal && (
            <form onSubmit={(e) => adduser(e)}>
              <input name="addname" className="border" type="text" />
              <input name="adddesc" className="border" type="text" />
              <input name="addimg" type="file" multiple />

              <button type="submit">save</button>
            </form>
          )}

          <div className="flex gap-40 p-10 flex-wrap">
            {users.map((e) => {
              return (
                <div
                  key={e.id}
                  className="flex flex-col w-[300px] bg-white shadow-xl rounded-3xl p-6 items-center gap-4 transition-transform hover:scale-105 hover:shadow-2xl"
                >
                  <h1 className="text-xl font-semibold text-gray-800">
                    {e.name}
                  </h1>
                  {e.images.map((img) => (
                    <div
                      key={img.id}
                      className="flex flex-col items-center gap-4 text-center"
                    >
                      <img
                        className="w-[280px] h-[200px] object-cover rounded-2xl shadow-md"
                        src={`${imgapi}${img.imageName}`}
                        alt={img.imageName}
                      />
                      <button
                        onClick={() => delteimg(img.id)}
                        className="px-4 py-2 text-sm font-medium text-white rounded-xl bg-red-500 hover:bg-red-600 transition-colors"
                      >
                        Delete Image
                      </button>
                    </div>
                  ))}{" "}
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => {
                        handleClickOpen();
                        seteditname(e.name);
                        seteditdesc(e.description);
                        setidx(e.id);
                      }}
                      className="px-4 py-2 text-sm font-medium text-white rounded-xl bg-blue-500 hover:bg-blue-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteuser(e.id)}
                      className="px-4 py-2 text-sm font-medium text-white rounded-xl bg-red-600 hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                    <Link
                      to={`/info/${e.id}`}
                      className="px-4 py-2 text-sm font-medium text-white rounded-xl bg-indigo-600 hover:bg-indigo-700 transition-colors"
                    >
                      Info
                    </Link>
                    <button
                      onClick={() => {
                        handleClickOpenadd1();
                        setidx2(e.id);
                      }}
                      className="px-4 py-2 text-sm font-medium text-white rounded-xl bg-blue-900 hover:bg-blue-950 transition-colors"
                    >
                      Add Img
                    </button>
                  </div>
                  <h1 className="mt-3 text-lg font-medium text-gray-700">
                    {e.isCompleted ? "Chill 😎" : "Relax 🌿"}
                  </h1>
                  <p className="text-sm text-gray-600 text-center leading-relaxed">
                    {e.description}
                  </p>
                  <label className="flex items-center gap-2 mt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={e.isCompleted}
                      onClick={() => checkboxstatus(e)}
                      className="w-5 h-5 accent-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Completed</span>
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className=" bg-white rounded-2xl shadow-lg flex items-center 2xl:w-[1000px] justify-between mt-10 m-auto flex-col 2xl:flex-row">
        <aside className="flex flex-col items-start gap-4 p-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 leading-tight">
            {t("csection1.title")}
          </h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            {t("csection1.subtitle")}
          </p>

          <button className="px-6 py-3 rounded-lg bg-[#F39C32] text-white font-medium shadow-md hover:bg-[#d9821f] transition-colors">
            {t("csection1.btn")}
          </button>
        </aside>
        <img src={img1} alt="" />
      </div>
    </>
  );
};

export default Catalog;
