
const quoteDisplay = document.getElementById("quote-display");
const quoteAuthor = document.getElementById("quote-author");
const fetchButton = document.getElementById("fetch-btn");


const API_URL = "https://api.quotable.io/random";


async function getQuote() {
    try {
       
        quoteDisplay.textContent = "Fetching new quote...";
        quoteAuthor.textContent = "";

        
        const response = await fetch(API_URL);
        
       
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        
        const data = await response.json();

       
        quoteDisplay.textContent = data.content;
        quoteAuthor.textContent = data.author;

    } catch (error) {
        
        console.error("Error fetching quote:", error);
        quoteDisplay.textContent = "Sorry, something went wrong. Please try again.";
        quoteAuthor.textContent = "";
    }
}


fetchButton.addEventListener("click", getQuote);


getQuote();