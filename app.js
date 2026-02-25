const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
  },
  {
    text: "What we achieve inwardly will change outer reality.",
    author: "Plutarch",
  },
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
  },
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteCounter = document.getElementById("quoteCounter");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const tweetBtn = document.getElementById("tweetBtn");
const copyMessage = document.getElementById("copyMessage");

let count = 0; 
let currentQuote = null; 
let previousIndex = -1;

function getRandomIndex(arrayLength) {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * arrayLength);
  } while (randomIndex === previousIndex && arrayLength > 1);

  previousIndex = randomIndex;
  return randomIndex;
}

function showTemporaryMessage(element, message, duration = 2000) {
  element.textContent = message;

  setTimeout(() => {
    element.textContent = "";
  }, duration);
}

function generateNewQuote() {
  const randomIndex = getRandomIndex(quotes.length);
  currentQuote = quotes[randomIndex];

  // Update the display
  quoteText.textContent = `"${currentQuote.text}"`;
  quoteAuthor.textContent = `— ${currentQuote.author}`;

  // Increment and update counter
  count++;
  quoteCounter.textContent = count;

  // Enable action buttons
  copyBtn.disabled = false;
  tweetBtn.disabled = false;

  // Clear any existing copy message
  copyMessage.textContent = "";

  // Add a fade-in animation
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;

  setTimeout(() => {
    quoteText.style.opacity = 1;
    quoteAuthor.style.opacity = 1;
  }, 50);
}

function copyToClipboard() {
  if(!currentQuote) return;

  const textToCopy = `"${currentQuote.text}" ${currentQuote.author}`;

  navigator.clipboard
    .writeText(textToCopy)
    .then(() => {
      showTemporaryMessage(copyMessage, "Copied to clipboard!");
  })
  .catch(() => {
    // Fallback for older browsers
    fallbackCopy(textToCopy);
  });
}

function fallbackCopy(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();

  try {
    document.execCommand("copy");
    showTemporaryMessage(copyMessage, "Copied to clipboard!");
  } catch (err) {
    showTemporaryMessage(copyMessage, "Failed to copy.")
  }

  document.body.removeChild(textArea);
}

function tweetQuote() {
  if (!currentQuote) return;

  const tweetText = `"${currentQuote.text}" - ${currentQuote.author}`;
  const twitterUrl = `https://twitter.com/intent//tweet?text=${encodeURIComponent(tweetText)}`;

  window.open(twitterUrl, "_blank");
}

newQuoteBtn.addEventListener("click", generateNewQuote);
copyBtn.addEventListener("click", copyToClipboard);
tweetBtn.addEventListener("click", tweetQuote);

// Allow spacebar or Enter to generate new quote
document.addEventListener("keydown", (event) => {
  if (event.code === "Space" || event.code === "Enter") {
    // Prevent triggering if user is focused on a button
    if (document.activateElement.tagName !== "BUTTON") {
      event.preventDefault();
      generateNewQuote();
    }
  }
});