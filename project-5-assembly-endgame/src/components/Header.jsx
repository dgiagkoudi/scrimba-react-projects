import gameIcon from "../assets/favicon.png" 
export default function Header() {
    return (
        <header>
            <img src={gameIcon} alt="Assembly: Endgame Game Icon" />
            <h1>Assembly: Endgame</h1>
        </header>
    )
}