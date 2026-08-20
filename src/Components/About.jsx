import "./Css/about.css";
import { useState, useEffect } from "react";
import { Header } from "./Header";
export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isVisiblee, setIsVisiblee] = useState(false);
  useEffect(()=>{
    document.title = "myPortfolio | About";
  },[])
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, 1500);
    return () => clearTimeout(timeout);
  }, []);
  {/* to delay whole page */}
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisiblee(true);
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <div className="aboutmain">
      <Header />
      {/* to delay whole page */}
      <div
        className={`about-main ${
          isVisiblee ? "visiblee" : ""
        } sm:pt-[2%] pt-[6%]`}
      >
        <div className="sm:text-[50px] text-[30px] sm:w-[100%] w-[100%] flex justify-center text-center font-[700] font-sans">
          <div
            className={`text ${
              isVisible ? "visible" : ""
            } w-[25%] flex justify-center text-justify`}
          >
            <span>About</span> <span className="text-[skyblue]">&nbsp;Me</span>
          </div>
        </div>

        <div className="image-container p-[3%] ">
          <div className="image ">
      
          </div>
        </div>

        <div
          className={`line ${
            isVisible ? "visible" : ""
          } sm:pt-[5px] pt-[12px] text-center sm:text-[40px] text-[25px]`}
        >
          Hi there! glad to see here
        </div>
        <div className="w-[80%] sm:pt-[3%] pt-[7%] text-justify mr-[10%] ml-[10%] sm:text-[large] text-[14px] font-serif">
          I am a full-stack developer who enjoys turning product requirements
          into reliable, user-friendly web applications. My experience spans the
          complete MERN workflow: responsive React frontends, Node.js and
          Express.js APIs, MongoDB data models, JWT authentication, validation,
          and cloud deployment. I have worked in Agile teams with Git, GitHub,
          and Jira, debugging across frontend, backend, API, and database layers.
          Alongside engineering, I am pursuing an M.Sc. in Machine Learning and
          Data Analytics at Aalen University, strengthening the analytical
          perspective I bring to software development.
        </div>
      </div>
    </div>
  );
};
