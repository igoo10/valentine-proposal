function nextPage() {
    window.location.href = "yes.html";
}

let dodgeCount = 0;
const playfulMessages = [
    "Nice try! 😏",
    "Nope! Can't catch me! 😜",
    "Almost! But not quite! 💨",
    "I'm too fast for you! ⚡",
    "You know you want to click YES! 💕",
    "Come on, just say YES! 😊",
    "NO is not an option! 💖",
    "Give up and click YES! 😉"
];

function moveButton() {
    const button = document.getElementById('noButton');
    const yesButton = document.getElementById('yesButton');
    
    dodgeCount++;
    
    // Show playful message
    const message = playfulMessages[dodgeCount % playfulMessages.length];
    button.textContent = message;
    
    // Revert back to "No" after a short delay
    setTimeout(() => {
        button.textContent = "No";
    }, 600);
    
    // Calculate safe boundaries with generous margins
    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;
    const margin = 50; // Keep 50px away from edges
    
    const maxX = window.innerWidth - buttonWidth - margin;
    const maxY = window.innerHeight - buttonHeight - margin;
    const minX = margin;
    const minY = margin;
    
    // Generate random position within safe boundaries
    const x = Math.random() * (maxX - minX) + minX;
    const y = Math.random() * (maxY - minY) + minY;
    
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    
    // Make YES button bigger and more attractive (with a cap)
    if (yesButton) {
        const yesScale = 1 + Math.min(dodgeCount * 0.08, 0.5);
        yesButton.style.transform = `scale(${yesScale})`;
    }
    
    // Add some rotation for fun
    const rotation = Math.random() * 360;
    button.style.transform = `rotate(${rotation}deg)`;
}

// Also move on click attempt
document.addEventListener('DOMContentLoaded', function() {
    const noButton = document.getElementById('noButton');
    noButton.addEventListener('click', function(e) {
        e.preventDefault();
        moveButton();
    });
    
    // Move when mouse gets close
    noButton.addEventListener('mouseenter', moveButton);
});
