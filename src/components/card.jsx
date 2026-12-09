import React from "react";
import "../App.css";

const card = ({ name, age, isSpecial }) => {

    return (
        <>
            <div className="user-card">
                <p>username : {name}</p>
                <p>age : {age}</p>
                <p>{isSpecial ? "⭐⭐⭐⭐⭐" : "⭐"}</p>
            </div>
        </>
    );
};

export default card;
