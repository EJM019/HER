const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const memoryDiv = document.getElementById('memory');

// Function to move the button randomly
function moveButton() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
}

// Move button when cursor gets close
noButton.addEventListener('mouseover', moveButton);

// Optional: Funny response for clicking "No"


// Reveal memory when "Yes" is clicked
yesButton.addEventListener('click', () => {
    memoryDiv.innerHTML = `
        <p>Hey Tesoro,💖</p>
       <p> Do you remember the day we met It felt like the universe aligned just for us. Your laughter, your smile—everything about you captivated me from the start.</p>
        <p>Every moment with you feels like a dream, and I’m so grateful to have you in my life.</p>
        <p> And our first kiss? It was 💋—soft,sweet, tender, and unforgettable.</p>
        <p>I couldn't think of a better way to ask you this ,will you be my valentine , my love. 💌</p>
    `;
    memoryDiv.style.display = "block";
    yesButton.style.display = "none"; // Hide button after click
    noButton.style.display = "none"; // Hide "No" button
    // Play romantic song
    const valentineSong = document.getElementById('valentineSong');
    valentineSong.play();
    
    document.getElementById('volume').addEventListener('input', (e) => {
        valentineSong.volume = e.target.value;
    });
  });  
