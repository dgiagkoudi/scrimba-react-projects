import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Entry from "./components/Entry";
import NewEntryForm from "./components/NewEntryForm";
import rawData from "./data";

export default function App() {
  const [entries, setEntries] = useState(
      rawData.map(item => ({ ...item, isFavorite: item.isFavorite || false }))
  );
  const [searchQuery, setSearchQuery] = useState("");
  const handleAddEntry = (newEntry) => {setEntries(prevEntries => [newEntry, ...prevEntries]);};
  const handleToggleFavorite = (id) => {
    setEntries(prevEntries => prevEntries.map(entry => entry.id === id ? { ...entry, isFavorite: !entry.isFavorite } : entry));
  };
  const filteredEntries = entries.filter(entry => entry.country.toLowerCase().includes(searchQuery.toLowerCase()));
  const entryElements = filteredEntries.map((entry) => (
    <Entry key={entry.id} entry={entry} onToggleFavorite={handleToggleFavorite} />
  ));
  
  return (
    <>
      <Header />
      <main className="container">
        <NewEntryForm onAddEntry={handleAddEntry} />
        <div className="search-container">
          <input type="text" placeholder="Filter by country.." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input"/>
        </div>
        <div className="entries-list">
          {entryElements.length > 0 ? entryElements : <p className="no-results">No travel entries found for this country.</p>}
        </div>
      </main>
      <Footer />
   </>
  );
}