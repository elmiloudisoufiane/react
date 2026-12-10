import { useState } from "react";

function Counter() {
    const [counter, setCounter] = useState(0);
    const [show, setShow] = useState(true)

    return (
        <>
            {show && <p>counter {counter}</p>}
            <button onClick={() => setCounter(counter + 1)}>add</button>
            <button onClick={() => setCounter(counter - 1)}>remove</button>

            <button onClick={()=> setShow(!show)}>
                {show ? "hide" : "Show"}
            </button>
        </>
    );
}

export default Counter;