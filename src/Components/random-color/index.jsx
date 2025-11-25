import { useEffect, useState } from "react"

export default function RandomColor() {
    const [typeOfColor, setTypeOfColor] = useState("hex");
    const [color, setColor] = useState("#000000");

    function randomNumber(length) {
        return Math.floor(Math.random() * length);
    }
    function handleHexColor() {
        let hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
        let hexColor = "#";
        for (let i = 0; i < 6; i++){
            hexColor += hex[randomNumber(hex.length)];
        }
        setColor(hexColor);
    }
    function handleRgbColor() {
        const r = randomNumber(256);
        const g = randomNumber(256);
        const b = randomNumber(256);
        setColor(`rgb(${r},${g},${b})`);
    }
    useEffect(() => {
        if (typeOfColor === "hex") handleHexColor();
        else handleRgbColor();
    },[typeOfColor])
    return (
        <div style={{
             width: '100vw',
            height: '100vh',
            background: color,
        }}>
            <button onClick={()=>setTypeOfColor("rgb")}>Generate RGB color</button>
            <button onClick={()=>setTypeOfColor("hex")}> Generate HEX color</button>
            <button onClick={typeOfColor==="hex"?handleHexColor:handleRgbColor}> Generate Random color</button>
            <div style={{
                 display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontSize: "60px",
                marginTop: "50px",
                flexDirection:"column",
                gap:"20px",
            }}>
                {typeOfColor==="hex"? "HEX COLOR": "RGB COLOR"}
                <div>
                    {color}
                </div>
             </div>
        </div>
    )
}