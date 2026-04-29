import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const AboutPage = () => {
  const about = [
    {
      number: "01",
      sub: "Prove every project",
      body: "Our Non-profit Organisation delivers transparent and accountable results for every project we undertake.",
      link: "See proof",
    },
    {
      number: "02",
      sub: "Open book",
      body: "We firmly believe in transparency and strive to maintain an open book approach with all stakeholders.",
      link: "View Financial",
    },
    {
      number: "03",
      sub: "Local partnerships",
      body: "Building strong relationships with the community is vital and we work closely with local partners.",
      link: "Learn More",
    },
  ];
  return (
    <div className="grid grid-cols-3 gap-4 divide-x w-[90%] rounded-3xl bg-amber-200 mx-auto ">
      {about.map((a, index) => (
        <div key={index} className="p-10">
          <h1 className="text-3xl font-bold text-gray-500">{a.number}</h1>
          <h3 className="text-xl">{a.sub}</h3>
          <p>{a.body}</p>
          <a className="font-bold">
            {a.link} <FaLongArrowAltRight />
          </a>
        </div>
      ))}
    </div>
  );
};

export default AboutPage;