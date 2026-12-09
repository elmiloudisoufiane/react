import React from "react";
import "../App.css";

const card = ({ name, age, isSpecial }) => {
    function showName() {
        alert("Hello, world!")
    }

    return (
        <>
            <div className="user-card">
                <p>username : {name}</p>
                <p>age : {age}</p>
                <p>{isSpecial ? "⭐⭐⭐⭐⭐" : "not Special"}</p>
                <button onClick={showName}>click</button>
            </div>
        </>
    );
};

export default card;
