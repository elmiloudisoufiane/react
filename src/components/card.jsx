import "../App.css";

const card = ({ name, age, isSpecial }) => {

    return (
        <>
            <div className="user-card">
                <p>username : {name}</p>
                <p>age : {age}</p>
                <p>{isSpecial ? "⭐⭐⭐⭐⭐" : "not Special"}</p>
                <button onClick={()=> alert(`Hello, ${name}`)}>click</button>
            </div>
        </>
    );
};

export default card;