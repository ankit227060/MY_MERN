let emoji = document.getElementById("emoji");
let des = document.getElementById("des");
let copyBtn = document.getElementById("copyBtn");
let result;

async function fetchEmoji() {
  let res = await fetch(
    "https://emoji-api.com/emojis?access_key=9c7371a64001b1fe2e0dee2314654ef48704cd01"
  );
  result = await res.json();
}
fetchEmoji();

// Generate random emoji when clicked
emoji.addEventListener("click", () => {
  let randNum = Math.floor(Math.random() * result.length);
  let description = result[randNum].unicodeName.split(".");
  let des2 = description[1].substring(2, description[1].length);

  emoji.innerHTML = result[randNum].character;
  des.innerHTML = des2;

  // Show copy button once emoji is generated
  copyBtn.style.display = "inline-block";
  copyBtn.textContent = "Copy Emoji"; // reset text if changed earlier
});

// Copy emoji when button clicked
copyBtn.addEventListener("click", () => {
  const currentEmoji = emoji.innerText;
  navigator.clipboard.writeText(currentEmoji).then(() => {
    // Change button text to show copied status
    copyBtn.textContent = " Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy Emoji"; // reset after 1.2s
    }, 1200);
  });
});
