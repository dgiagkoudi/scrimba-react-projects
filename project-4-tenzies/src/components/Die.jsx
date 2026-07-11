import React from "react"

const Die = React.memo(function Die(props) {
    const styles = { backgroundColor: props.isHeld ? "#59E391" : "white" }
    const dots = Array.from({ length: props.value }).map((_, index) => (
        <span key={index} className="dot"></span>
    ))
    const animationClass = props.isRolling && !props.isHeld ? "rolling" : ""
    
    return (
        <button style={styles} onClick={() =>
            props.hold(props.id)} 
            className={`die-face face-${props.value} ${animationClass}`}
            aria-pressed={props.isHeld} 
            aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`}
        >
            {dots}
        </button>
    )
})

export default Die