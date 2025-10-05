import React from "react";
import ProfilePic from "../Assets/olivia-bennett-image.png";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
  return (
    <div id="testimonials" className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Testimonial</p>
        <h1 className="primary-heading">What They Are Saying</h1>
        <p className="primary-text">
          Discover why our customers keep coming back for more freshly baked goodness.
        </p>
      </div>
      <div className="testimonial-section-bottom">
        <img src={ProfilePic} alt="" />
        <p>
          Fast delivery and such fresh ingredients! The lemon loaf tasted like it 
          came straight from a bakery in Paris.
        </p>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <h2>Olivia Bennett</h2>
      </div>
    </div>
  );
};

export default Testimonial;