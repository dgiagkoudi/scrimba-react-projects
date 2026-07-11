import badge from "../assets/badge.png"

export default function Header() {
    return (
        <header className="header">
            <img src={badge} alt="Event Badge Icon" />
            <h1>Event Badge Generator</h1>
        </header>
    )
}