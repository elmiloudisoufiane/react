import React from "react";

const card = ({ User }) => {
    const { name, age } = User;
    return (
        <>
            <h1>Card Component Name : {name}</h1>
            <h1>Card Component Age : {age}</h1>
        </>
    );
};

export default card;
