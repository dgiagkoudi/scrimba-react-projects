export async function fetchRandomWord() {
    try {
        const response = await fetch("https://api.datamuse.com/words?sp=??????&max=100");
        if (!response.ok) throw new Error("Network response was not ok");
        
        const words = await response.json();
        
        const randomIndex = Math.floor(Math.random() * words.length);
        return words[randomIndex].word; 
    } catch (error) {
        console.error("Failed to fetch word from API, using fallback", error);
        const fallbacks = ["react", "script", "github", "vessel", "coding", "player"];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
}