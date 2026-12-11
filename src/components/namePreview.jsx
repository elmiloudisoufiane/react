import { useState } from "react";

function NamePreview() {
    const [name, setName] = useState("");

    return(
        <>
        <input type="text" id="input" value={name} onChange={(e)=> setName(e.target.value)}/>
        <p>{name}</p>
        <button onClick={()=> setName("")}>clear</button>
        </>
    );
}

export default NamePreview;