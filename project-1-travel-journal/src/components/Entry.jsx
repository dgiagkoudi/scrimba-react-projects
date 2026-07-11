import PropTypes from "prop-types";
import markerIcon from "../assets/marker.png";

export default function Entry({ entry, onToggleFavorite }) {
    const { id, img, title, country, googleMapsLink, dates, text, isFavorite } = entry;

    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={img.src} alt={img.alt}/>
            </div>
            <div className="info-container">
                <div className="location-row">
                    <img className="marker" src={markerIcon} alt="map marker icon"/>
                    <span className="country">{country}</span>
                    <a href={googleMapsLink} target="_blank" rel="noreferrer">View on Google Maps</a>
                    <button className={`fav-btn ${isFavorite ? "active" : ""}`} onClick={() => onToggleFavorite(id)}>{isFavorite ? "❤️ Favorite" : "🤍 Add to Favorites"}</button>
                </div>
                <h2 className="entry-title">{title}</h2>
                <p className="trip-dates">{dates}</p>
                <p className="entry-text">{text}</p>
            </div>
        </article>
    );
}

Entry.propTypes = {
    entry: PropTypes.shape({
        id: PropTypes.number.isRequired,
        img: PropTypes.shape({src: PropTypes.string.isRequired, alt: PropTypes.string.isRequired}).isRequired,
        title: PropTypes.string.isRequired,
        country: PropTypes.string.isRequired,
        googleMapsLink: PropTypes.string.isRequired,
        dates: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        isFavorite: PropTypes.bool
    }).isRequired,
    onToggleFavorite: PropTypes.func.isRequired
};