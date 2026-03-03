import React, { useEffect, useState } from 'react'
import { FiSun } from "react-icons/fi";
import { FiMoon } from "react-icons/fi";

import "./Darkmode.css"

function Darkmode() {
    const [mode, setMode] = useState("darkmode")
    function toggle() {
        if (mode === "darkmode") {
            setMode("lightmode")
        } else {
            setMode("darkmode")
        }
    }
    useEffect(() => {
        document.body.className = mode
    }, [mode])

    return (
        <button className="darkmode-btn" onClick={() => {
            toggle()
            console.log(mode);
        }}>{mode === "darkmode" ? <FiSun /> : <FiMoon /> }</button>
    )

}

export default Darkmode
