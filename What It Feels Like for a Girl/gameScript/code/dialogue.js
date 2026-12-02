
const dialogueBox = document.querySelector(".dialogue");
const speakerBox = document.querySelector(".sName");

const dialogueText = document.getElementById("dialogueText");
const speakerName = document.getElementById("speakerName");

const characterImage = document.getElementById("characterImage");

// visual novel animation
let typingSpeed = 35;
let typingInterval = null;
let charIndex = 0;
let isTyping = false;

// current
let dialogues = [];
let currentDialogue = 0;
let battleStarted = false;

function unlockDiary() {

    const diaryButton = document.getElementById("diaryButton");

    diaryButton.classList.remove("locked");

}


// display
function showDialogue() {

    clearInterval(typingInterval);

    const dialogue = dialogues[currentDialogue];

    speakerName.textContent = dialogue.speaker;
    dialogueText.textContent = "";

    // mom appears
    if (dialogue.speaker === "MOM") {
        characterImage.src = "../assets/images/characthers/mom.png";
        characterImage.style.display = "block";
    }

    else if (dialogue.speaker === "DAD") {
        characterImage.src = "../assets/images/characthers/dad.png";
        characterImage.style.display = "block";
    }

    else {
        characterImage.style.display = "none";
    }

    charIndex = 0;
    isTyping = true;

    typingInterval = setInterval(function () {

        dialogueText.textContent += dialogue.text.charAt(charIndex);

        charIndex++;

        if (charIndex >= dialogue.text.length) {
            clearInterval(typingInterval);
            isTyping = false;
        }

    }, typingSpeed);
}


// next
function nextDialogue() {

    if (isTyping) {

        clearInterval(typingInterval);

        dialogueText.textContent = dialogues[currentDialogue].text;

        isTyping = false;
        return;
    }

    if (currentDialogue < dialogues.length - 1) {

        currentDialogue++;
        showDialogue();

    } else {

        hideDialogue();

        if (dialogues === livingDialogues && !battleStarted) {
            unlockDiary();
            battleStarted = true;
            showRoundOne();
            // showRoundTwo();
            // showRoundThree();

        }
    }
}

// previous
function previousDialogue() {

    if (battleStarted) return;

    if (currentDialogue > 0) {

        currentDialogue--;
        showDialogue();

    }
}

// hide
function hideDialogue() {

    clearInterval(typingInterval);
    isTyping = false;

    dialogueBox.style.display = "none";
    speakerBox.style.display = "none";
}


// start
function startDialogue(newDialogues) {

    clearInterval(typingInterval);

    dialogues = newDialogues;
    currentDialogue = 0;

    dialogueBox.style.display = "block";
    speakerBox.style.display = "block";

    showDialogue();
}

// keyboard
document.addEventListener("keydown", function (event) {

    if (event.target.matches("input, textarea, select")) {
        return;
    }

    if (event.code === "Space") {

        event.preventDefault();

        if (!event.repeat) {
            nextDialogue();
        }

    }

    if (event.code === "ArrowLeft") {

        event.preventDefault();

        if (!event.repeat) {
            previousDialogue();
        }

    }

});

document.addEventListener("DOMContentLoaded", function () {

    const diaryButton = document.getElementById("diaryButton");

    diaryButton.classList.add("locked");

});

startDialogue(bedDialogues);

// BATTLE
let playerPoints = 0;
let hasChosenCard = false;
let currentRound = 1;

// card choice
function chooseCard(choice) {

    if (!battleStarted || hasChosenCard) return;

    hasChosenCard = true;

    // PLAYER'S CHOICE
    if (choice === "fool") {
        playerPoints += 2;
    }

    else if (choice === "cups") {
        playerPoints += 1;
    }

    else if (choice === "wands") {
        playerPoints -= 1;
    }

    console.log("Player points:", playerPoints);

    setTimeout(function () {
        if (currentRound === 1) {
            document.querySelector(".roundOne").style.display = "none";
            showRoundTwo();
        }
        else if (currentRound === 2) {
            document.querySelector(".roundTwo").style.display = "none";
            showBattleResult();
        }
        // else if (currentRound === 3) {
        //     document.querySelector(".roundThree").style.display = "none";
        //     // showRoundThree();
        //     console.log("FINAL SCORE:", playerPoints);
        // }
    }, 500);
}

// round one
function showRoundOne() {
    const roundOne = document.querySelector(".roundOne")
    roundOne.style.display = "flex"

    currentRound = 1;
    hasChosenCard = false;
    // playerPoints = 0;
}
// round two
function showRoundTwo() {
    const roundTwo = document.querySelector(".roundTwo")
    roundTwo.style.display = "flex"

    currentRound = 2;
    hasChosenCard = false;
    // playerPoints = 0;
}

// ending outcome
function showBattleResult() {
    const result = document.querySelector(".battleResult");
    result.style.display = "block";

    // if the score = 4, they will get the tower ending
    if (playerPoints === 4) {
        document.getElementById("tower").style.display = "block";
    }
    // if the score = 3, they will get the six of swords ending
    else if (playerPoints >= 2 && playerPoints <= 3) {
        document.getElementById("sixOfSwords").style.display = "block";
    }
    // if the score <=2, they will get the moon ending
    else if (playerPoints <= 1) {
        document.getElementById("moon").style.display = "block";
    }

    console.log(playerPoints);
}

// // round three
// function showRoundThree() {
//     const roundThree = document.querySelector(".roundThree")
//     roundThree.style.display = "flex"

//     currentRound = 3;
//     hasChosenCard = false;
//     // playerPoints = 0;
// }

