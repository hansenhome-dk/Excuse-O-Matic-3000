const excuses = [
    "My Cat ate my Internet.",
    "My keyboard is on strike.",
    "I was debugging my Coffee."
];

function getExcuse(index) {
    return excuses[index] || "No excuse found!";
}

function generateExcuse() {
    const index = Math.floor(math.random() * excuses.length);
    document.getElementByID("excuse").innerText = getExcuse(index);
}