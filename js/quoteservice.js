
let quotes = [
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Great things are done by a series of small things.",
        author: "Vincent van Gogh"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    }
];

export function showDailyQuote() {

    let quoteText = document.getElementById("quoteText");
    let quoteAuthor = document.getElementById("quoteAuthor");

    let today = new Date();

    let dayNumber = Math.floor(
        today.getTime() / (1000 * 60 * 60 * 24)
    );

    let quote = quotes[dayNumber % quotes.length];

    quoteText.textContent = '"' + quote.text + '"';

    quoteAuthor.textContent = "- " + quote.author;

}
