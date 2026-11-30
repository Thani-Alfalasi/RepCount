var exerciseNames = [
   "Bench press", "Incline dumbbell press", "Push-up", "Cable fly",
   "Deadlift", "Pull-up", "Barbell row", "Lat pulldown",
   "Squat", "Leg press", "Romanian deadlift", "Lunge",
   "Overhead press", "Lateral raise", "Face pull",
   "Barbell curl", "Triceps pushdown", "Hammer curl",
   "Plank", "Crunch", "Hanging leg raise"
];

var exerciseGroups = [
   "Chest", "Chest", "Chest", "Chest",
   "Back", "Back", "Back", "Back",
   "Legs", "Legs", "Legs", "Legs",
   "Shoulders", "Shoulders", "Shoulders",
   "Arms", "Arms", "Arms",
   "Abs", "Abs", "Abs"
];

var exerciseTips = [
   "Feet flat, shoulder blades pinched, lower the bar to mid-chest.",
   "Bench at 30 degrees, press up and slightly inward.",
   "Body in a straight line, elbows about 45 degrees from the body.",
   "Soft elbows, bring hands together in a hugging motion.",
   "Flat back, bar close to the shins, push the floor away.",
   "Start from a full hang, pull the chest toward the bar.",
   "Hinge at the hips, pull the bar to the lower ribs.",
   "Lean back slightly, pull the bar to the upper chest.",
   "Knees track over toes, break parallel, keep the chest up.",
   "Feet shoulder-width, do not lock the knees at the top.",
   "Push the hips back, soft knees, feel the hamstrings stretch.",
   "Long step, back knee almost touches the floor.",
   "Squeeze the glutes, press the bar straight over the head.",
   "Lead with the elbows and stop at shoulder height.",
   "Pull the rope to the face, elbows high.",
   "Elbows pinned to the sides, no swinging.",
   "Keep the elbows still and fully straighten the arms.",
   "Neutral grip, slow lowering phase.",
   "Straight line from head to heels, breathe normally.",
   "Curl the ribs toward the hips, do not pull on the neck.",
   "Avoid swinging, curl the pelvis up at the top."
];

function getNumber(key) {
   var value = localStorage.getItem("rc_" + key);
   if (value == null) {
      return 0;
   }
   return parseFloat(value);
}

function getText(key) {
   var value = localStorage.getItem("rc_" + key);
   if (value == null) {
      return "";
   }
   return value;
}

function saveValue(key, value) {
   localStorage.setItem("rc_" + key, value);
}

function epley1RM(weight, reps) {
   return weight * (1 + reps / 30);
}

function brzycki1RM(weight, reps) {
   return weight * 36 / (37 - reps);
}

function dayTextAgo(daysAgo) {
   var now = new Date();
   var past = new Date(now.getTime() - daysAgo * 86400000);
   return past.getFullYear() + "-" + (past.getMonth() + 1) + "-" + past.getDate();
}

function currentStreak() {
   var last = getText("lastDay");
   if (last == dayTextAgo(0) || last == dayTextAgo(1)) {
      return getNumber("streak");
   }
   return 0;
}

function updateStreak() {
   var last = getText("lastDay");
   if (last == dayTextAgo(0)) {
      return;
   }
   if (last == dayTextAgo(1)) {
      saveValue("streak", getNumber("streak") + 1);
   } else {
      saveValue("streak", 1);
   }
   saveValue("lastDay", dayTextAgo(0));
}

var badgeIcons = ["🏁", "💪", "🏋️", "🔥", "🏆", "🧠"];
var badgeNames = ["First Rep", "Iron Regular", "10k Kg Club", "Consistency Master", "PR Breaker", "Quiz Whiz"];
var badgeDescriptions = [
   "Finish your first workout.",
   "Finish 5 workouts.",
   "Lift a total volume of 10,000 kg.",
   "Train 3 days in a row.",
   "Beat a personal record.",
   "Score 5/5 in the safety quiz."
];
var badgeGoals = [1, 5, 10000, 3, 1, 5];
var badgeUnits = ["workouts", "workouts", "kg", "days", "PRs", "correct"];

function badgeValue(i) {
   switch (i) {
      case 0:
      case 1:
         return getNumber("workouts");
      case 2:
         return getNumber("totalVolume");
      case 3:
         return currentStreak();
      case 4:
         return getNumber("prCount");
      case 5:
         return getNumber("quizBest");
      default:
         return 0;
   }
}

function badgeUnlocked(i) {
   return badgeValue(i) >= badgeGoals[i];
}

function recordWorkout(names, reps, weights, count) {
   var volume = 0;
   var prNames = "";
   var prCount = 0;

   for (var i = 0; i < count; i++) {
      volume += reps[i] * weights[i];

      var estimate = epley1RM(weights[i], reps[i]);
      var best = getNumber("best_" + names[i]);
      if (estimate > best) {
         if (best > 0 && prNames.indexOf(names[i]) == -1) {
            if (prNames != "") {
               prNames += ", ";
            }
            prNames += names[i];
            prCount++;
         }
         saveValue("best_" + names[i], estimate);
      }
   }

   for (var j = 2; j > 0; j--) {
      saveValue("recentDate" + j, getText("recentDate" + (j - 1)));
      saveValue("recentVolume" + j, getText("recentVolume" + (j - 1)));
      saveValue("recentSets" + j, getText("recentSets" + (j - 1)));
   }
   saveValue("recentDate0", dayTextAgo(0));
   saveValue("recentVolume0", Math.floor(volume));
   saveValue("recentSets0", count);

   saveValue("workouts", getNumber("workouts") + 1);
   saveValue("totalVolume", getNumber("totalVolume") + Math.floor(volume));
   saveValue("prCount", getNumber("prCount") + prCount);
   updateStreak();

   var earned = 10 + 5 * prCount;
   saveValue("points", getNumber("points") + earned);

   var message = "Workout saved! +" + earned + " points.";
   if (prCount > 0) {
      message += " New personal record: " + prNames + "!";
   }
   return message;
}

function loadSampleData() {
   saveValue("workouts", 5);
   saveValue("totalVolume", 15156);
   saveValue("points", 70);
   saveValue("prCount", 2);
   saveValue("streak", 3);
   saveValue("lastDay", dayTextAgo(0));

   saveValue("recentDate0", dayTextAgo(0));
   saveValue("recentVolume0", 4000);
   saveValue("recentSets0", 5);
   saveValue("recentDate1", dayTextAgo(1));
   saveValue("recentVolume1", 4560);
   saveValue("recentSets1", 5);
   saveValue("recentDate2", dayTextAgo(2));
   saveValue("recentVolume2", 3950);
   saveValue("recentSets2", 5);

   saveValue("best_Bench press", 84);
   saveValue("best_Squat", 110);
   saveValue("best_Deadlift", 116);
}

function resetAllData() {
   var keys = ["workouts", "totalVolume", "points", "prCount", "quizBest", "streak", "lastDay", "selected"];
   for (var i = 0; i < keys.length; i++) {
      localStorage.removeItem("rc_" + keys[i]);
   }
   for (var j = 0; j < 3; j++) {
      localStorage.removeItem("rc_recentDate" + j);
      localStorage.removeItem("rc_recentVolume" + j);
      localStorage.removeItem("rc_recentSets" + j);
   }
   for (var k = 0; k < exerciseNames.length; k++) {
      localStorage.removeItem("rc_best_" + exerciseNames[k]);
   }
}

function showMessage(text) {
   var box = document.getElementById("message");
   box.innerHTML = text;
   box.style.display = "block";
}

function hideMessage() {
   document.getElementById("message").style.display = "none";
}
