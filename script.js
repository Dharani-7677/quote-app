// All quotes
const quotes = {
    study: [
        "Study now so life becomes easier later.",
        "Discipline beats motivation every time.",
        "Focus on progress, not perfection.",
        "Read a little daily — it compounds.",
        "Your future is built by the work you do today."
    ],

    life: [
        "Life is a collection of moments.",
        "Every day is a chance to grow.",
        "Choose kindness — it never fails.",
        "Life becomes beautiful when you stop comparing.",
        "Stay patient — everything comes at the right time."
    ],

    love: [
        "Love grows when you appreciate the small things.",
        "Real love is understanding, not perfection.",
        "Love is quiet, steady and gentle.",
        "You are loved more than you think.",
        "Love brings clarity, not confusion."
    ],

    peace: [
        "Peace begins from within.",
        "Let go. Breathe. Continue.",
        "A calm mind creates a strong life.",
        "Protect your peace at all costs.",
        "Silence is sometimes the best answer."
    ],

    motivation: [
        "Start before you feel ready.",
        "Consistency creates miracles.",
        "Push yourself — results will follow.",
        "Your only limit is your mindset.",
        "Success starts with tiny steps."
    ],

    success: [
        "Success tastes sweeter when earned.",
        "Small daily wins build big success.",
        "Never stop learning — it fuels progress.",
        "Success comes to those who persist.",
        "Your dedication shapes your destiny."
    ]
};

// Read category from URL
const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

// Set category title
if (category && document.getElementById("categoryTitle")) {
    document.getElementById("categoryTitle").innerText =
        category.charAt(0).toUpperCase() + category.slice(1) + " Quotes";
}

// Generate quote function
function generateQuote() {
    const box = document.getElementById("quoteBox");
    const list = quotes[category] || [];

    const randomQuote = list[Math.floor(Math.random() * list.length)];

    box.style.opacity = 0;

    setTimeout(() => {
        box.innerText = randomQuote;
        box.style.opacity = 1;
    }, 300);
}
