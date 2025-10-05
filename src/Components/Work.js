import React from "react";
import { FaBirthdayCake, FaCalendarAlt, FaTruck } from "react-icons/fa";

const Work = () => {
  const workInfoData = [
    {
      icon: <FaBirthdayCake size={100} color="#F4A7B9" />,
    title: "Choose Your Cake",
    text: "Pick from our signature flavors or create your own design.",
  },
  {
    icon: <FaCalendarAlt size={100} color="#F4A7B9" />,
    title: "Set Your Date",
    text: "Select a pickup or delivery date that fits your celebration.",
  },
  {
    icon: <FaTruck size={100} color="#F4A7B9" />,
    title: "Enjoy Fresh Delivery",
    text: "We’ll bake and deliver your cake fresh and on time.",
    },
  ];
  return (
    <div id="work" className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How It Works</h1>
        <p className="primary-text">
          Ordering your dream cake is simple.<br/>
          Just follow these three sweet steps.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              {data.icon}
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;