import chefLogo from "../assets/chef.png"

export default function Header() {
    return (
        <header>
            <img src={chefLogo} alt="Chef Icon" />
            <h1>Chef Hugging Face</h1>
        </header>
    )
}