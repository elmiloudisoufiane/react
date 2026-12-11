import { useState } from "react";
import "../App.css";

function Counter() {
    const [counter, setCounter] = useState(0);
    const [show, setShow] = useState(true)

    let elementName = "soso";

    if(counter > 0){
        elementName = "posi"
    } else if(counter < 0){
        elementName = "nega"
    }

    return (
        <>
            {show && <p className={`counter_value ${elementName}`}>counter {counter}</p>}
            <button onClick={() => setCounter(counter + 1)}>add</button>
            <button onClick={() => setCounter(counter - 1)}>remove</button>

            <button onClick={() => setShow(!show)}>
                {show ? "hide" : "Show"}
            </button>
        </>
    );
}

export default Counter;