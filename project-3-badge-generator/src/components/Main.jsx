import { useState, useEffect, useRef } from "react"
import { toPng } from "html-to-image"

export default function Main() {
    const [badge, setBadge] = useState({
        fullName: "John Doe",
        jobTitle: "Software Engineer",
        company: "Tech Corp Inc.",
        qrData: "https://linkedin.com",
        bgUrl: "https://picsum.photos/id/526/400/500"
    })
    
    const [bgIds, setBgIds] = useState([56, 96, 100, 114, 115, 117, 119, 210, 213, 220, 223, 274, 307, 314, 345, 526, 535, 537, 544, 546, 813, 830, 893, 939, 967, 998, 999, 1042, 1073, 1081])
    const badgeRef = useRef(null)

    function handleChange(event) {
        const { value, name } = event.currentTarget
        setBadge(prevBadge => ({
            ...prevBadge,
            [name]: value
        }))
    }

    function getNewBackground() {
        const randomIndex = Math.floor(Math.random() * bgIds.length)
        const randomId = bgIds[randomIndex]
        const newUrl = `https://picsum.photos/id/${randomId}/400/500?random=${Math.random()}`
        
        setBadge(prevBadge => ({
            ...prevBadge,
            bgUrl: newUrl
        }))
    }

    function downloadBadge() {
        if (badgeRef.current === null) return
        
        toPng(badgeRef.current, { cacheBust: true, pixelRatio: 2 })
            .then((dataUrl) => {
                const link = document.createElement('a')
                link.download = `${badge.fullName.replace(/\s+/g, '_')}_badge.png`
                link.href = dataUrl
                link.click()
            })
            .catch((err) => {
                console.error('Oops, something went wrong with the download!', err)
            })
    }

    function printBadge() {
        window.print()
    }

    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(badge.qrData)}`

    return (
        <main>
            <div className="form">
                <label>Full Name
                    <input type="text" placeholder="e.g. John Doe" name="fullName" onChange={handleChange} value={badge.fullName}/>
                </label>
                <label>Job Title
                    <input type="text" placeholder="e.g. Software Engineer" name="jobTitle" onChange={handleChange} value={badge.jobTitle}/>
                </label>
                <label>Company
                    <input type="text" placeholder="e.g. Tech Corp Inc." name="company" onChange={handleChange} value={badge.company}/>
                </label>
                <label>QR Code Link
                    <input type="text" placeholder="e.g. LinkedIn Profile URL" name="qrData" onChange={handleChange} value={badge.qrData}/>
                </label>
                <button type="button" onClick={getNewBackground} className="btn-center">Change Badge Style</button>
                <div className="action-buttons">
                    <button type="button" onClick={downloadBadge} className="btn-action">Download</button>
                    <button type="button" onClick={printBadge} className="btn-action btn-print">Print</button>
                </div>
            </div>
            
            <div className="badge-container">
                <div className="badge" ref={badgeRef}>
                    <img src={badge.bgUrl} alt="Badge Background" className="badge-bg" />
                    
                    <div className="badge-overlay-content">
                        <div className="badge-main-info">
                            <div className="badge-type">ATTENDEE</div>
                            <h2 className="badge-name">{badge.fullName}</h2>
                            <p className="badge-title">{badge.jobTitle}</p>
                            <p className="badge-company">{badge.company}</p>
                        </div>
                        <div className="badge-qr-container">
                            <img src={qrCodeUrl} alt="Badge QR Code" className="badge-qr" />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}