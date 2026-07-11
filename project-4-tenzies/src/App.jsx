import { useState, useRef, useEffect, useCallback } from "react"
import Die from "./components/Die"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"
import Footer from "./components/Footer"

export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice())
  const [rollCount, setRollCount] = useState(0)
  const [isRolling, setIsRolling] = useState(false)
  
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem("tenzies_highScore")) || Infinity
  )

  const buttonRef = useRef(null)
  const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)    

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus()
      if (rollCount < highScore) {
        setHighScore(rollCount)
        localStorage.setItem("tenzies_highScore", rollCount.toString())
      }
    }
  }, [gameWon, rollCount, highScore])
  
  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6), 
      isHeld: false, 
      id: nanoid()
    }))
  }
    
  function rollDice() {
    if (!gameWon) {
      setRollCount(prevCount => prevCount + 1)
      setIsRolling(true)
      
      setTimeout(() => setIsRolling(false), 500)

      setDice(oldDice => oldDice.map(die =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      ))
    } else {
      setDice(generateAllNewDice())
      setRollCount(0)
    }
  }
  
  const hold = useCallback((id) => {
    setDice(oldDice => oldDice.map(die => 
      die.id === id ? { ...die, isHeld: !die.isHeld } : die 
    ))
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && document.activeElement !== buttonRef.current) {
        e.preventDefault()
        rollDice()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gameWon, dice])

  const diceElements = dice.map(dieObj => (
    <Die key={dieObj.id} id={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld} hold={hold} isRolling={isRolling} />
  ))

  return (
    <>
      {gameWon && <Confetti />}
      <main>
        <div className="stats-container">
          <p className="stats-text">Rolls: <strong>{rollCount}</strong></p>
          <p className="stats-text">Best Score: <strong>{highScore === Infinity ? "-" : highScore}</strong></p>
        </div>
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls. (Or press Spacebar to roll!)</p>
        <div className="dice-container">{diceElements}</div>
        <button ref={buttonRef} className="roll-dice" onClick={rollDice}>{gameWon ? "New Game" : "Roll"}</button>
      </main>
      <Footer />
    </>
  )
}