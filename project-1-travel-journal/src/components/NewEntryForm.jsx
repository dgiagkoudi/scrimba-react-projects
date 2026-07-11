import { useState } from "react";
import PropTypes from "prop-types";

export default function NewEntryForm({ onAddEntry }) {
    const [title, setTitle] = useState("");
    const [country, setCountry] = useState("");
    const [googleMapsLink, setGoogleMapsLink] = useState("");
    const [dates, setDates] = useState("");
    const [text, setText] = useState("");
    const [imgUrl, setImgUrl] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!title || !country || !text) return;

        const newEntry = {
            id: Date.now(),
            title,
            country,
            googleMapsLink: googleMapsLink || "https://maps.google.com",
            dates: dates || "No dates added",
            text,
            img: { src: imgUrl || "https://images.unsplash.com/photo-1488646953014-85cb44e25828", alt: title },
            isFavorite: false
        };

        onAddEntry(newEntry);

        setTitle("");
        setCountry("");
        setGoogleMapsLink("");
        setDates("");
        setText("");
        setImgUrl("");
    };

    return (
        <form className="entry-form" onSubmit={handleSubmit}>
            <h3>Add New Travel Entry</h3>
            <input type="text" placeholder="Title (e.g., Louvre Museum)" value={title} onChange={(e) => setTitle(e.target.value)} required  />
            <input type="text" placeholder="Country (e.g., France)" value={country} onChange={(e) => setCountry(e.target.value)} required />
            <input type="url" placeholder="Image URL" value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} />
            <input type="url" placeholder="Google Maps URL" value={googleMapsLink} onChange={(e) => setGoogleMapsLink(e.target.value)} />
            <input type="text" placeholder="Dates (e.g., 12 May, 2024 - 24 May, 2024)" value={dates} onChange={(e) => setDates(e.target.value)} />
            <textarea placeholder="Description & experiences..." value={text} onChange={(e) => setText(e.target.value)} required/>
            <button type="submit">Add to Journal</button>
        </form>
    );
}

NewEntryForm.propTypes = {
    onAddEntry: PropTypes.func.isRequired
};