import { useState } from "react";
import "../App.css";

const card = ({ name, age, description, isSpecial }) => {
    const [show, setShow] = useState(false)

    return (
        <>
            <div className="user-card">
                <p>username : {name}</p>
                <p>age : {age}</p>
                <p>{isSpecial ? "⭐⭐⭐⭐⭐" : "not Special"}</p>
                {show && <p>{description}</p>}
                {description && <button onClick={() => setShow(!show)}>{show ? "hide" : "show"}</button>}
            </div>
        </>
    );
};

export default card;