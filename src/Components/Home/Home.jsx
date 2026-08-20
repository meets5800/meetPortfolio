import "../Css/home.css"
import { useState, useEffect } from "react";

import { HomeSymbol } from "./HomeSymbol";
import { HomeButtons } from "./HomeButtons";
import { Header } from "../Header";

export const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isVisiblee, setIsVisiblee] = useState(false);

  useEffect(() => {
    document.title = "myPortfolio";
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisiblee(true);
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <>
      <div className="homemain">
      <Header />
        <div className={`home-main ${isVisiblee ? "visiblee" : ""} `}>
          <div className="first pr-[0%] sm:pr-[40%]">
            <p className="name sm:text-[50px] text-[30px] sm:w-[100%] w-[100%] sm:tracking-[6px] tracking-[2px] ">
              Hi, I am Meet Sutariya
            </p>
            <p className="wd text-[24px] sm:text-[40px] w-[100%] sm:w-[10%] sm:tracking-[6px] tracking-[1px]">
              Full-Stack Developer
            </p>
            <p
              className={`data ${
                isVisible ? "visible" : ""
              } sm:text-[18px] text-[14px] font-sans `}
            >
              Full-stack developer with professional experience building and
              shipping production features across the MERN stack. I design
              responsive React interfaces, secure REST APIs, and database-backed
              services using Node.js, Express.js, and MongoDB. I am currently
              pursuing an M.Sc. in Machine Learning and Data Analytics and bring
              an analytical, collaborative approach to every product I build.
            </p>
            <HomeButtons />
            <HomeSymbol />
          </div>
        </div>
      </div>
    </>
  );
};
