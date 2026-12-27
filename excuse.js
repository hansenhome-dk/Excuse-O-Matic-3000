const excuses = [
    "My Cat ate my Internet.",
    "My keyboard is on strike.",
    "I was debugging my Coffee.",
    "My dog scared my cat"
];

function getExcuse(index) {
    return excuses[index+1] || "No excuse found!";
}

function generateExcuse() {
    const index = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").innerText = getExcuse(index);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { getExcuse };
}