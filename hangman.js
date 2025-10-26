var POSSIBLE_WRDS = ["hams", "gold", "kug", "epoch", "moon", "harbor"];
var word = "";
var guesses = "";
var MAX_GUESSES = 6;
var guess_count = MAX_GUESSES;
var Muun = 0;
var orbit = 10;

function newGame(){
    var randomIndex = parseInt(Math.random() * POSSIBLE_WRDS.length);
    word = POSSIBLE_WRDS[randomIndex];
    guesses = "";
    guess_count = MAX_GUESSES;
    updatePage();
    console.log(`Send me the word to guess: ${word}`);
}

function guessLetter(){
    var input = document.getElementById("guess");
    var letter = input.value;
    if(word.indexOf(letter) < 0) {
        console.log(`Error!`);
        guess_count--;
    }
    guesses += letter;
    updatePage();
    input.value = "";
    console.log(`Show me the letter guessed!: ${letter}`);
    
}

function updatePage(){
    var clueString = "";
    for (var i = 0; i < word.length; i++){
        var currentLetter = word.charAt(i);
        if(guesses.indexOf(currentLetter) >= 0){
            clueString += currentLetter + " ";
        }
        
        else {
            clueString += "_ ";
        }
    }

    var clue = document.getElementById("clue");
    clue.innerHTML = clueString;

    var guessArea = document.getElementById("guesses");
    guessArea.innerHTML = "Guessed Letters: " + guesses;
    
    var image = document.getElementById("HangmanImage");
    image.src = "images/hangman" + guess_count + ".gif";
    console.log(`hangman image currently: ${image}`);
}