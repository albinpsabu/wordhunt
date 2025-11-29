const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementById("result");
const btn = document.getElementById("search-btn");

// Create an audio element in memory
let audio = new Audio();

btn.addEventListener("click", () => {
    let inpWord = document.getElementById("inp-word").value;
    
    // 1. Fetch Data
    fetch(`${url}${inpWord}`)
        .then((response) => response.json())
        .then((data) => {
            
            // 2. Update the UI
            result.innerHTML = `
                <div class="word">
                    <h3>${inpWord}</h3>
                    <button onclick="audio.play()">
                        <i class="fas fa-volume-up"></i>
                    </button>
                </div>
                <div class="details">
                    <p>${data[0].meanings[0].partOfSpeech}</p>
                    <p>${data[0].phonetic || ""}</p>
                </div>
                <p class="word-meaning">
                   ${data[0].meanings[0].definitions[0].definition}
                </p>
                <p class="word-example">
                    "${data[0].meanings[0].definitions[0].example || "No example available."}"
                </p>`;
            
            // 3. Find and Set Audio
            // We loop through phonetics to find the one that actually has an audio link
            let audioSource = null;
            for (let i = 0; i < data[0].phonetics.length; i++) {
                if (data[0].phonetics[i].audio !== '') {
                    audioSource = data[0].phonetics[i].audio;
                    break;
                }
            }
            
            if (audioSource) {
                audio.src = audioSource;
            } else {
                // Disable button if no sound
                document.querySelector('.word button').style.opacity = "0.5";
                document.querySelector('.word button').onclick = null;
            }
        })
        .catch(() => {
            result.innerHTML = `<h3 class="error">Couldn't find the word 😕</h3>`;
        });
});