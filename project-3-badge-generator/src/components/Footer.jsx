export default function Footer() {
    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} Event Badge Generator. Built with React & Picsum API.</p>
            <a href="https://github.com/dgiagkoudi" className="footer-link" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
    )
}