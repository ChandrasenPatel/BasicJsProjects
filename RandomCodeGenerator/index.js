const para = document.getElementById("para");
const button = document.querySelector('button')
const quotes = [
    "Honesty is the best policy",
    "Hard work is the key to success",
    "Knowledge is power",
    "Time is money",
    "Practice makes perfect",
    "Actions speak louder than words",
    "Health is wealth",
    "Where there is a will, there is a way",
    "Failure is the stepping stone to success",
    "Never give up",
    "Believe in yourself",
    "Dream big and work hard",
    "Every cloud has a silver lining",
    "Patience is a virtue",
    "Unity is strength",
    "Kindness costs nothing",
    "Learning never stops",
    "Success comes to those who work hard",
    "A good beginning makes a good ending",
    "Discipline is the bridge between goals and success",
    "Experience is the best teacher",
    "Self-confidence is the key to achievement",
    "Small steps lead to big results",
    "Respect others to earn respect",
    "Honesty builds trust"
];
button.addEventListener('click', () => {
    para.textContent = quotes[Math.floor(Math.random() * 26)];
});