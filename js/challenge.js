function showBadges() {
   var html = "";
   for (var i = 0; i < badgeNames.length; i++) {
      var cardClass = "card badge";
      var status = "LOCKED - " + Math.floor(badgeValue(i)) + " / " + badgeGoals[i] + " " + badgeUnits[i];

      if (badgeUnlocked(i)) {
         cardClass = "card badge unlocked";
         status = "UNLOCKED";
      }
      html += "<div class='" + cardClass + "'>" +
              "<div class='badge-icon'>" + badgeIcons[i] + "</div>" +
              "<h3>" + badgeNames[i] + "</h3>" +
              "<p class='muted'>" + badgeDescriptions[i] + "</p>" +
              "<div class='badge-status'>" + status + "</div></div>";
   }
   document.getElementById("badge-grid").innerHTML = html;
   document.getElementById("points").innerHTML = getNumber("points");
}

var questions = [
   "What should you do before a heavy lifting session?",
   "How much sleep do most adults need for good recovery?",
   "What does progressive overload mean?",
   "Your form breaks down on a heavy set. What is the safest choice?",
   "When do muscles mostly grow?"
];

var options = [
   "Skip the warm-up to save time", "Warm up with lighter sets", "Only stretch cold muscles", "Start with your maximum weight",
   "4-5 hours", "5-6 hours", "7-9 hours", "10-12 hours",
   "Lifting the same weight forever", "Gradually increasing the demand on your muscles", "Training only once a week", "Doing only cardio",
   "Add more weight", "Hold your breath and push", "Stop the set or lower the weight", "Ignore it",
   "During the workout", "During rest and recovery", "While warming up", "Only when you are sore"
];

var correctAnswers = [1, 2, 1, 2, 1];

var explanations = [
   "A warm-up raises blood flow and prepares joints and muscles.",
   "Most adults recover best with 7-9 hours of sleep.",
   "Adding weight, reps or sets over time keeps you improving.",
   "Poor form is a common cause of injuries, so stop or reduce the load.",
   "Training is the stimulus, but growth happens while you recover."
];

var current = 0;
var score = 0;
var answered = false;

function showQuestion() {
   answered = false;
   document.getElementById("quiz-progress").innerHTML = "Question " + (current + 1) + " of " + questions.length;
   document.getElementById("quiz-question").innerHTML = questions[current];
   document.getElementById("quiz-error").innerHTML = "";
   document.getElementById("quiz-feedback").innerHTML = "";
   document.getElementById("quiz-button").innerHTML = "Check answer";

   var html = "";
   for (var i = 0; i < 4; i++) {
      html += "<label class='option' id='option" + i + "'>" +
              "<input type='radio' name='answer' id='radio" + i + "'> " +
              options[current * 4 + i] + "</label>";
   }
   document.getElementById("quiz-options").innerHTML = html;
}

function quizSubmit() {

   if (answered) {
      current++;
      if (current < questions.length) {
         showQuestion();
      } else {
         finishQuiz();
      }
      return;
   }

   var picked = -1;
   for (var i = 0; i < 4; i++) {
      if (document.getElementById("radio" + i).checked) {
         picked = i;
      }
   }
   if (picked == -1) {
      document.getElementById("quiz-error").innerHTML = "Please choose an answer first.";
      return;
   }
   document.getElementById("quiz-error").innerHTML = "";

   var right = correctAnswers[current];
   document.getElementById("option" + right).style.borderColor = "#4cc38a";
   document.getElementById("option" + right).style.backgroundColor = "#12281d";

   if (picked == right) {
      score++;
      document.getElementById("quiz-feedback").innerHTML = "Correct! " + explanations[current];
   } else {
      document.getElementById("option" + picked).style.borderColor = "#ef6461";
      document.getElementById("option" + picked).style.backgroundColor = "#2a1717";
      document.getElementById("quiz-feedback").innerHTML = "Not quite. " + explanations[current];
   }

   answered = true;
   if (current == questions.length - 1) {
      document.getElementById("quiz-button").innerHTML = "See results";
   } else {
      document.getElementById("quiz-button").innerHTML = "Next question";
   }
}

function finishQuiz() {
   var best = getNumber("quizBest");
   var message = "You scored " + score + " out of " + questions.length + ".";

   if (score > best) {
      var gained = (score - best) * 10;
      saveValue("points", getNumber("points") + gained);
      saveValue("quizBest", score);
      message += " New best! +" + gained + " points.";
   } else {
      message += " Beat your best score of " + best + " to earn more points.";
   }

   document.getElementById("quiz-summary").innerHTML = message;
   document.getElementById("quiz-form").style.display = "none";
   document.getElementById("quiz-final").style.display = "block";
   showBadges();
}

function retryQuiz() {
   current = 0;
   score = 0;
   document.getElementById("quiz-form").style.display = "block";
   document.getElementById("quiz-final").style.display = "none";
   showQuestion();
}

function start() {
   document.getElementById("quiz-retry").addEventListener("click", retryQuiz, false);
   showBadges();
   showQuestion();
}

window.addEventListener("load", start, false);
