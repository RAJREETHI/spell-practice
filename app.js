let words = [];     // Loaded from words.json
let index = 0;      // Current word index
let correct = 0;
let wrong = 0;

// Load words on start
fetch("words.json")
  .then(res => res.json())
  .then(data => {
    words = data;
    console.log("Words loaded:", words);
    showWord();
  });

// Show the current word (meaning + part of speech)
function showWord() {
  const w = words[index];
  console.log(w);
  document.getElementById("meaning").innerText = w.definition;
  document.getElementById("pos").innerText = w.partOfSpeech;

  document.getElementById("answer").value = "";
  document.getElementById("result").innerText = "";
  document.getElementById("nextBtn").style.display = "none";
}

// Speak the word aloud
document.getElementById("listenBtn").onclick = () => {
  const utter = new SpeechSynthesisUtterance(words[index].word);
  speechSynthesis.speak(utter);
};

// Check user's entered spelling
document.getElementById("checkBtn").onclick = () => {
  const user = document.getElementById("answer").value.trim().toLowerCase();
  const actual = words[index].word.toLowerCase();

  if (user === actual) {
    correct++;
    document.getElementById("result").innerText = "✅ Correct!";
  } else {
    wrong++;
    document.getElementById("result").innerText = `❌ Wrong! Correct spelling: ${words[index].word}`;
  }

  document.getElementById("nextBtn").style.display = "block";
};

// Move to next word
document.getElementById("nextBtn").onclick = () => {
  index++;

  if (index >= words.length) {
    alert("No more words!");
    return;
  }

  showWord();
};

// End session
document.getElementById("endBtn").onclick = () => {
  document.getElementById("score").innerText =
    `You tried ${correct + wrong} words. Correct: ${correct}, Wrong: ${wrong}`;
};
