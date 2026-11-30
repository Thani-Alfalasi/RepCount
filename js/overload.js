var percentValues = [95, 90, 85, 80, 75, 70, 65, 60];
var percentReps = [2, 4, 6, 8, 10, 12, 15, 20];

function checkWeight() {
   var box = document.getElementById("rm-weight");
   var weight = parseFloat(box.value);
   if (!(weight > 0 && weight <= 1000)) {
      box.style.borderColor = "#ef6461";
      return "Weight must be a number between 0.5 and 1000 kg.<br>";
   }
   box.style.borderColor = "#2a3135";
   return "";
}

function checkReps() {
   var box = document.getElementById("rm-reps");
   var reps = parseFloat(box.value);
   if (!(reps >= 1 && reps <= 20) || reps != Math.floor(reps)) {
      box.style.borderColor = "#ef6461";
      return "Reps must be a whole number from 1 to 20.<br>";
   }
   box.style.borderColor = "#2a3135";
   return "";
}

function calculateRM() {
   var errors = checkWeight() + checkReps();
   document.getElementById("rm-errors").innerHTML = errors;

   if (errors != "") {
      document.getElementById("rm-result").style.display = "none";
      return;
   }

   var weight = parseFloat(document.getElementById("rm-weight").value);
   var reps = parseFloat(document.getElementById("rm-reps").value);
   var epley = epley1RM(weight, reps);
   var brzycki = brzycki1RM(weight, reps);
   var average = (epley + brzycki) / 2;

   document.getElementById("res-epley").innerHTML = epley.toFixed(1);
   document.getElementById("res-brzycki").innerHTML = brzycki.toFixed(1);
   document.getElementById("res-average").innerHTML = average.toFixed(1);
   document.getElementById("rm-result").style.display = "block";

   showPercentages(average);
}

function showPercentages(oneRM) {
   var rows = "";
   for (var i = 0; i < percentValues.length; i++) {
      rows += "<tr><td>" + percentValues[i] + "%</td>" +
              "<td>" + (oneRM * percentValues[i] / 100).toFixed(1) + " kg</td>" +
              "<td>" + percentReps[i] + "</td></tr>";
   }
   document.getElementById("percent-rows").innerHTML = rows;
   document.getElementById("percent-table").style.display = "table";
   document.getElementById("percent-hint").style.display = "none";
}

function suggestNext() {
   var weightBox = document.getElementById("next-weight");
   var lowBox = document.getElementById("next-low");
   var highBox = document.getElementById("next-high");
   var doneBox = document.getElementById("next-done");

   var weight = parseFloat(weightBox.value);
   var low = parseFloat(lowBox.value);
   var high = parseFloat(highBox.value);
   var done = parseFloat(doneBox.value);
   var errors = "";

   weightBox.style.borderColor = "#2a3135";
   lowBox.style.borderColor = "#2a3135";
   highBox.style.borderColor = "#2a3135";
   doneBox.style.borderColor = "#2a3135";

   if (!(weight >= 0 && weight <= 1000)) {
      errors += "Current weight must be between 0 and 1000 kg.<br>";
      weightBox.style.borderColor = "#ef6461";
   }
   if (!(low >= 1) || low != Math.floor(low)) {
      errors += "Low rep range must be a whole number of 1 or more.<br>";
      lowBox.style.borderColor = "#ef6461";
   }
   if (!(high > low) || high != Math.floor(high)) {
      errors += "High rep range must be a whole number greater than the low value.<br>";
      highBox.style.borderColor = "#ef6461";
   }
   if (!(done >= 0 && done <= 100) || done != Math.floor(done)) {
      errors += "Reps managed must be a whole number from 0 to 100.<br>";
      doneBox.style.borderColor = "#ef6461";
   }

   document.getElementById("next-errors").innerHTML = errors;
   var result = document.getElementById("next-result");
   if (errors != "") {
      result.innerHTML = "";
      return;
   }

   if (done >= high) {
      var step = 1;
      if (weight >= 40) {
         step = 2.5;
      }
      result.innerHTML = "Great job! Increase to " + (weight + step) + " kg and aim for " + low + " reps.";
   } else if (done >= low) {
      result.innerHTML = "Keep " + weight + " kg and try for " + (done + 1) + " reps on every set.";
   } else {
      result.innerHTML = "Too heavy for now. Drop to about " + (weight * 0.95).toFixed(1) + " kg and build up again.";
   }
}

function start() {

   document.getElementById("rm-weight").addEventListener("blur", checkWeight, false);
   document.getElementById("rm-reps").addEventListener("blur", checkReps, false);
}

window.addEventListener("load", start, false);
