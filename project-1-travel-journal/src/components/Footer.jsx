export default function Footer() {
    return (
        <footer>
            <p>© {new Date().getFullYear()} Travel Journal. Built with React & Scrimba Data.</p>
            <a href="https://github.com/dgiagkoudi" className="footer-link" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
    )
}