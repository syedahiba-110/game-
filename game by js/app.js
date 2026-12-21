
var cards = ["🍎", "🍌", "🍇", "🍓", "🍌", "🍓", "🍎", "🍇"];

var selectedCards = [];

var matchedCards = [];

var remainingCards = [
    "🍎", "🍌", "🍇", "🍓",
    "🍌", "🍓", "🍎", "🍇"
];

var moves = 0;
var pairs = 0;

var message = document.getElementById("message");


// CARD 0

function flipCard(index) {

    if (selectedCards.length == 2) {
        return;
    }

    if (matchedCards.indexOf(index) !== -1) {
        return;
    }

    if (selectedCards.indexOf(index) !== -1) {
        return;
    }

    document.getElementById("card" + index).innerHTML = cards[index];

    selectedCards.push(index);


    if (selectedCards.length == 2) {

        moves = moves + 1;

        var firstCard = selectedCards[0];

        var secondCard = selectedCards[1];

        if (cards[firstCard] == cards[secondCard]) {

            message.innerHTML = "🎉 Great! You found a match!";

            matchedCards.push(firstCard);

            matchedCards.push(secondCard);

            var firstPosition = remainingCards.indexOf(cards[firstCard]);

            remainingCards.splice(firstPosition, 1);

            var secondPosition = remainingCards.indexOf(cards[secondCard]);

            remainingCards.splice(secondPosition, 1);

            document.getElementById("card" + firstCard).disabled = true;

            document.getElementById("card" + secondCard).disabled = true;

            pairs = pairs + 1;

            selectedCards.pop();

            selectedCards.pop();

            if (pairs == 4) {

                message.innerHTML = "🏆 Congratulations! You Won!";

                alert("You completed the game!");

            }

        } else {

            message.innerHTML = "❌ Not a match! Try again.";

            document.getElementById("hideBtn").disabled = false;

        }

        document.getElementById("moves").innerHTML = moves;

        document.getElementById("pairs").innerHTML = pairs;

    }

}


// HIDE UNMATCHED CARDS

function hideCards() {

    var firstCard = selectedCards.pop();

    var secondCard = selectedCards.pop();

    document.getElementById("card" + firstCard).innerHTML = "?";

    document.getElementById("card" + secondCard).innerHTML = "?";

    document.getElementById("hideBtn").disabled = true;

    message.innerHTML = "Find the matching cards!";

}


// RESTART GAME

function restartGame() {

    cards = ["🍎", "🍌", "🍇", "🍓", "🍌", "🍓", "🍎", "🍇"];

    selectedCards = [];

    matchedCards = [];

    remainingCards = [
        "🍎", "🍌", "🍇", "🍓",
        "🍌", "🍓", "🍎", "🍇"
    ];

    moves = 0;

    pairs = 0;

    document.getElementById("moves").innerHTML = 0;

    document.getElementById("pairs").innerHTML = 0;

    message.innerHTML = "Find the matching cards!";

    document.getElementById("hideBtn").disabled = true;

    document.getElementById("card0").innerHTML = "?";
    document.getElementById("card1").innerHTML = "?";
    document.getElementById("card2").innerHTML = "?";
    document.getElementById("card3").innerHTML = "?";
    document.getElementById("card4").innerHTML = "?";
    document.getElementById("card5").innerHTML = "?";
    document.getElementById("card6").innerHTML = "?";
    document.getElementById("card7").innerHTML = "?";

    document.getElementById("card0").disabled = false;
    document.getElementById("card1").disabled = false;
    document.getElementById("card2").disabled = false;
    document.getElementById("card3").disabled = false;
    document.getElementById("card4").disabled = false;
    document.getElementById("card5").disabled = false;
    document.getElementById("card6").disabled = false;
    document.getElementById("card7").disabled = false;

}
