import { Header } from "./Header";
import { useState, useEffect } from "react";
import "./Css/education.css";

const education = [
  { period: "Sep 2025 - Present", title: "M.Sc. Machine Learning and Data Analytics", place: "Aalen University, Aalen, Germany", detail: "Coursework includes Machine Learning & Deep Learning, Data Analytics, NLP, Predictive Analysis, Big Data & Data Mining, and Artificial Intelligence." },
  { period: "Jul 2020 - May 2024", title: "B.Eng. Computer Engineering", place: "A.D. Patel Institute of Technology, Anand, India", detail: "Graduated from The Charutar Vidya Mandal University with a final grade of 8.43/10.00." },
  { period: "Jun 2018 - May 2020", title: "Higher Secondary Education (Science)", place: "Ramkrushna Vidyabhavan, Surat, India", detail: "Completed the science stream with a final grade of 68.30%." },
];
const experience = [
  { period: "Jun 2024 - Jan 2025", title: "Full Stack Developer", place: "PropX Infotech, India", detail: "Built and maintained React, Node.js, Express.js, and MongoDB applications; delivered REST APIs, authentication, CRUD features, validation, and production bug fixes in an Agile team." },
  { period: "May 2023 - May 2024", title: "Full Stack Web Developer Intern", place: "BVM Infotech, India", detail: "Built full-stack features, developed and tested REST APIs, integrated frontend components with backend services, and collaborated through Git." },
];
const Timeline = ({ items }) => items.map((item) => (
  <article className="cards" key={`${item.period}-${item.title}`}>
    <div className="text-sky-300 font-semibold">{item.period}</div>
    <h2 className="sm:text-[25px] text-[21px] font-[800] mt-1">{item.title}</h2>
    <div className="text-slate-300">{item.place}</div><p className="mt-3">{item.detail}</p>
  </article>
));
export const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isVisiblee, setIsVisiblee] = useState(false);
  useEffect(() => {
    document.title = "myPortfolio | My Journey";
    const titleTimer = setTimeout(() => setIsVisible(true), 800);
    const pageTimer = setTimeout(() => setIsVisiblee(true), 400);
    return () => { clearTimeout(titleTimer); clearTimeout(pageTimer); };
  }, []);
  return <div className="educationmain"><Header />
    <main className={`education-main ${isVisiblee ? "visiblee" : ""} sm:pt-[2%] pt-[6%]`}>
      <div className="sm:text-[50px] text-[35px] flex justify-center text-center font-[700] font-sans"><div className={`text ${isVisible ? "visible" : ""} flex justify-center`}><span>My</span><span className="text-[skyblue]">&nbsp;Journey</span></div></div>
      <div className="journey-grid pt-[25px] text-justify gap-7 sm:text-[16px] text-[14px]"><section><h1 className="flex justify-center sm:text-[30px] text-[25px] font-[800]">Education</h1><div className="mt-5"><Timeline items={education} /></div></section><section><h1 className="flex justify-center sm:text-[30px] text-[25px] font-[800]">Experience</h1><div className="mt-5"><Timeline items={experience} /></div></section></div>
    </main></div>;
};
