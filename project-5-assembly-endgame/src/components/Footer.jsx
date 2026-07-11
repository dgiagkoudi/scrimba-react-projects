export default function Footer() {
    return (
        <footer>
            <p>© {new Date().getFullYear()} Assembly: Endgame. Built with React & Datamuse API.</p>
            <a href="https://github.com/dgiagkoudi" className="footer-link" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
    )
}