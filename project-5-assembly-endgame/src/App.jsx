import { useState, useEffect, useMemo, useCallback } from 'react'
import { clsx } from "clsx"
import { languages } from "./languages"
import { getFarewellText } from "./utils"
import Confetti from "react-confetti"
import Header from './components/Header'
import Footer from './components/Footer'
import { fetchRandomWord } from './utils/wordApi'
import { RotateCcw, Trophy, PartyPopper, Frown } from 'lucide-react'

export default function AssemblyEndgame() {
  const [currentWord, setCurrentWord] = useState("")
  const [guessedLetters, setGuessedLetters] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [winStreak, setWinStreak] = useState(() => { return Number(localStorage.getItem("assembly_win_streak")) || 0 })
  const [hasTrackedResult, setHasTrackedResult] = useState(false)
  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  const maxAttempts = languages.length - 1

  const startNewGame = useCallback(async () => {
    setIsLoading(true)
    const word = await fetchRandomWord()
    setCurrentWord(word.toLowerCase())
    setGuessedLetters([])
    setHasTrackedResult(false)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    startNewGame()
  }, [startNewGame])

  const addGuessedLetter = useCallback((letter) => {
    const lowerLetter = letter.toLowerCase()
    setGuessedLetters(prevLetters => prevLetters.includes(lowerLetter) ? prevLetters : [...prevLetters, lowerLetter])
  }, [])

  useEffect(() => {
    if (isLoading) return
    function handleKeyDown(event) {
      const key = event.key.toLowerCase()
      if (alphabet.includes(key)) { addGuessedLetter(key) }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isLoading, addGuessedLetter])

  const wrongGuessCount = useMemo(() => {
    if (!currentWord) return 0
    return guessedLetters.filter(letter => !currentWord.includes(letter)).length
  }, [guessedLetters, currentWord])
  
  const attemptsLeft = useMemo(() => {
    return maxAttempts - wrongGuessCount
  }, [wrongGuessCount, maxAttempts])
  
  const isGameWon = useMemo(() => {
    if (!currentWord) return false
    return currentWord.split("").every(letter => guessedLetters.includes(letter))
  }, [guessedLetters, currentWord])
  
  const isGameLost = useMemo(() => {
    return wrongGuessCount >= maxAttempts
  }, [wrongGuessCount, maxAttempts])
  
  const isGameOver = isGameWon || isGameLost
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  
  const isLastGuessIncorrect = useMemo(() => {
    return lastGuessedLetter && !currentWord.includes(lastGuessedLetter)
  }, [lastGuessedLetter, currentWord])

  useEffect(() => {
    if (isGameOver && !hasTrackedResult) {
      if (isGameWon) {
        setWinStreak(prev => {
          const newStreak = prev + 1
          localStorage.setItem("assembly_win_streak", newStreak)
          return newStreak
        })
      } else if (isGameLost) {
        setWinStreak(0)
        localStorage.setItem("assembly_win_streak", 0)
      }
      setHasTrackedResult(true)
    }
  }, [isGameOver, isGameWon, isGameLost, hasTrackedResult])

  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount
    const styles = { backgroundColor: lang.backgroundColor, color: lang.color }
    const className = clsx("chip", isLanguageLost && "lost")
    return (
      <span className={className} style={styles} key={lang.name}>{lang.name}</span>
    )
  })

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter)
    const letterClassName = clsx(isGameLost && !guessedLetters.includes(letter) && "missed-letter")
    return (
      <span key={index} className={letterClassName}>{shouldRevealLetter ? letter.toUpperCase() : ""}</span>
    )
  })

  const keyboardElements = alphabet.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter)
    const isWrong = isGuessed && !currentWord.includes(letter)
    const className = clsx({ correct: isCorrect, wrong: isWrong })

    return (
      <button className={className} key={letter} disabled={isGameOver || isGuessed} aria-disabled={isGuessed} aria-label={`Letter ${letter}`} onClick={() => addGuessedLetter(letter)}>
        {letter.toUpperCase()}
      </button>
    )
  })

  const gameStatusClass = clsx("game-status", { won: isGameWon, lost: isGameLost, farewell: !isGameOver && isLastGuessIncorrect })

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (<p className="farewell-message">{getFarewellText(languages[wrongGuessCount - 1].name)}</p>) 
    }
    if (isGameWon) { return (<><h2>You win!</h2><p>Well done! <PartyPopper size={17} className="icon-inline" /></p></>) }
    if (isGameLost) { return (<><h2>Game over!</h2><p><Frown size={17} className="icon-inline" /> You lose! Better start learning Assembly..</p></>) }
    return null
  }

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="loading-screen">
          <h2 className="loading-text">Loading Secret Word...</h2> 
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      { isGameWon && <Confetti recycle={false} numberOfPieces={2000} /> }
      <Header />
      <main>
        <p className="game-instructions">Guess the word within {attemptsLeft} attempts to keep the programming world safe from Assembly!</p>
        <div className="streak-counter"><Trophy size={25} className="icon-inline" />Current Win Streak: {winStreak}</div>
        {renderGameStatus() && (<section aria-live="polite" role="status" className={gameStatusClass}>{renderGameStatus()}</section>)}
        <section className="language-chips">{languageElements}</section>
        <section className="word">{letterElements}</section>
        <section className="sr-only" aria-live="polite" role="status">
          <p>{lastGuessedLetter && (currentWord.includes(lastGuessedLetter) ? `Correct! The letter ${lastGuessedLetter} is in the word.` : `Sorry, the letter ${lastGuessedLetter} is not in the word.`)}
            You have {attemptsLeft} attempts left.
          </p>
          <p>Current word: {currentWord.split("").map(letter => guessedLetters.includes(letter) ? letter + "." : "blank.").join(" ")}</p>
        </section>
        <section className="keyboard">{keyboardElements}</section>
        {isGameOver && <button className="new-game" onClick={startNewGame}><RotateCcw size={17} className="icon-inline" />New Game</button>}
      </main>
      <Footer />
    </>
  )
}