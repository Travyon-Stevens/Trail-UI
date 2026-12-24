import React from "react";
import "./HeroText.css";

function HeroText(){
    return (
        <div className="hero-text"> 
            <h1>
                The Financial Path 
                <br/>
                To Your Future
            </h1> 

            <p className="hero-text-subtitle">
            Simple budgeting. Purpose driven.
            </p>

            <p className="hero-text-description">
                Trail assists you in keeping your finances well organized while providing you
                a simple way to budget—giving you a peace of mind while ensuring you stay purpose driven.
            </p>
        </div>
    )
}

export default HeroText;