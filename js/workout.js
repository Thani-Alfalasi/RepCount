var setNames = new Array();
var setReps = new Array();
var setWeights = new Array();
var setCount = 0;

var timeLeft = 90;
var timerId = null;

function fillExerciseList() {
   var html = "";
   for (var i = 0; i < exerciseNames.length; i++) {
      html += "<option value='" + i + "'>" + exerciseGroups[i] + " - " + exerciseNames[i] + "</option>";
   }
   document.getElementById("exercise").innerHTML = html;

   var chosen = getText("selected");
   if (chosen != "") {
      document.getElementById("exercise").value = chosen;
      saveValue("selected", "");
   }
}

function addSet() {
   var index = parseInt(document.getElementById("exercise").value);
   var name = exerciseNames[index];
   var reps = "";
   var weight = "";

   for (var i = setCount - 1; i >= 0; i--) {
      if (setNames[i] == name) {
         reps = setReps[i];
         weight = setWeights[i];
         break;
      }
   }

   setNames[setCount] = name;
   setReps[setCount] = reps;
   setWeights[setCount] = weight;
   setCount++;
   showSets();
}

function removeSet(index) {

   for (var i = index; i < setCount - 1; i++) {
      setNames[i] = setNames[i + 1];
      setReps[i] = setReps[i + 1];
      setWeights[i] = setWeights[i + 1];
   }
   setCount--;
   showSets();
}

function clearSets() {
   setCount = 0;
   document.getElementById("errors").innerHTML = "";
   showSets();
}

function showSets() {
   var html = "";
   for (var i = 0; i < setCount; i++) {
      html += "<div class='set-row'>" +
              "<span class='set-number'>" + (i + 1) + "</span>" +
              "<span class='exercise-name'>" + setNames[i] + "</span>" +
              "<input type='number' id='reps" + i + "' value='" + setReps[i] + "' min='1' max='100' step='1' placeholder='Reps' onkeyup='repsChanged(" + i + ")' onchange='repsChanged(" + i + ")'>" +
              "<input type='number' id='weight" + i + "' value='" + setWeights[i] + "' min='0' max='1000' step='0.5' placeholder='kg' onkeyup='weightChanged(" + i + ")' onchange='weightChanged(" + i + ")'>" +
              "<button type='button' class='button small secondary' onclick='removeSet(" + i + ")'>Remove</button>" +
              "</div>";
   }
   document.getElementById("sets").innerHTML = html;

   if (setCount == 0) {
      document.getElementById("empty-message").style.display = "block";
   } else {
      document.getElementById("empty-message").style.display = "none";
   }
   updateTotals();
}

function repsChanged(i) {
   setReps[i] = document.getElementById("reps" + i).value;
   updateTotals();
}

function weightChanged(i) {
   setWeights[i] = document.getElementById("weight" + i).value;
   updateTotals();
}

function updateTotals() {
   var volume = 0;
   for (var i = 0; i < setCount; i++) {
      var reps = parseFloat(setReps[i]);
      var weight = parseFloat(setWeights[i]);
      if (reps >= 1 && weight >= 0) {
         volume += reps * weight;
      }
   }
   document.getElementById("volume").innerHTML = Math.floor(volume);
   if (setCount == 1) {
      document.getElementById("set-count").innerHTML = "1 set";
   } else {
      document.getElementById("set-count").innerHTML = setCount + " sets";
   }
}

function finishWorkout() {
   var errors = "";
   var repsNumbers = new Array();
   var weightNumbers = new Array();

   if (setCount == 0) {
      errors = "Add at least one set before finishing.";
   }

   for (var i = 0; i < setCount; i++) {
      var reps = parseFloat(setReps[i]);
      var weight = parseFloat(setWeights[i]);
      var repsBox = document.getElementById("reps" + i);
      var weightBox = document.getElementById("weight" + i);
      repsBox.style.borderColor = "#2a3135";
      weightBox.style.borderColor = "#2a3135";

      if (!(reps >= 1 && reps <= 100) || reps != Math.floor(reps)) {
         errors += "Set " + (i + 1) + ": reps must be a whole number from 1 to 100.<br>";
         repsBox.style.borderColor = "#ef6461";
      }
      if (!(weight >= 0 && weight <= 1000)) {
         errors += "Set " + (i + 1) + ": weight must be a number from 0 to 1000 kg.<br>";
         weightBox.style.borderColor = "#ef6461";
      }
      repsNumbers[i] = reps;
      weightNumbers[i] = weight;
   }

   document.getElementById("errors").innerHTML = errors;
   if (errors != "") {
      return;
   }

   var message = recordWorkout(setNames, repsNumbers, weightNumbers, setCount);
   setCount = 0;
   showSets();
   showMessage(message);
}

function showTime() {
   var minutes = Math.floor(timeLeft / 60);
   var seconds = timeLeft % 60;
   if (minutes < 10) {
      minutes = "0" + minutes;
   }
   if (seconds < 10) {
      seconds = "0" + seconds;
   }
   document.getElementById("timer").innerHTML = minutes + ":" + seconds;
}

function tick() {
   timeLeft--;
   showTime();
   if (timeLeft <= 0) {
      timerFinished();
   }
}

function timerFinished() {
   pauseTimer();
   document.getElementById("timer").style.color = "#ef6461";
   document.getElementById("timer").style.animation = "pulse 0.6s ease-in-out 5";
   document.getElementById("beep").play();
   showMessage("Rest is over - time for the next set!");
}

function startTimer() {
   if (timerId != null) {
      return;
   }
   if (timeLeft <= 0) {
      timeLeft = parseInt(document.getElementById("rest-length").value);
   }
   document.getElementById("timer").style.color = "#2cc8d8";
   document.getElementById("timer").style.animation = "none";
   timerId = setInterval(tick, 1000);
}

function pauseTimer() {
   clearInterval(timerId);
   timerId = null;
}

function resetTimer() {
   pauseTimer();
   timeLeft = parseInt(document.getElementById("rest-length").value);
   document.getElementById("timer").style.color = "#2cc8d8";
   document.getElementById("timer").style.animation = "none";
   showTime();
}

function start() {
   fillExerciseList();
   showSets();
   resetTimer();

   document.getElementById("btn-add").addEventListener("click", addSet, false);
   document.getElementById("btn-finish").addEventListener("click", finishWorkout, false);
   document.getElementById("btn-clear").addEventListener("click", clearSets, false);
   document.getElementById("timer-start").addEventListener("click", startTimer, false);
   document.getElementById("timer-pause").addEventListener("click", pauseTimer, false);
   document.getElementById("timer-reset").addEventListener("click", resetTimer, false);
   document.getElementById("rest-length").addEventListener("change", resetTimer, false);
}

window.addEventListener("load", start, false);
