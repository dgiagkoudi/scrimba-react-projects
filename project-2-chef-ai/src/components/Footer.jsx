export default function Footer() {
    return (
        <footer>
            <p>© {new Date().getFullYear()} Chef Hugging Face. Built with React & Hugging Face AI.</p>
            <a href="https://github.com/dgiagkoudi" className="footer-link" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
    )
}