var groupChoices = ["All", "Chest", "Back", "Legs", "Shoulders", "Arms", "Abs"];
var activeGroup = "All";

function showExercises() {
   var text = document.getElementById("search").value.toLowerCase();
   var html = "";
   var found = 0;

   for (var i = 0; i < exerciseNames.length; i++) {
      var groupOk = (activeGroup == "All" || exerciseGroups[i] == activeGroup);
      var textOk = (exerciseNames[i].toLowerCase().indexOf(text) != -1);

      if (groupOk && textOk) {
         html += "<div class='card exercise-card'>" +
                 "<img src='img/" + exerciseGroups[i].toLowerCase() + ".svg' alt='" + exerciseGroups[i] + " icon'>" +
                 "<div class='card-body'>" +
                 "<h3>" + exerciseNames[i] + "</h3>" +
                 "<p class='muted'>" + exerciseTips[i] + "</p>" +
                 "<button type='button' class='button small' onclick='useExercise(" + i + ")'>Use in workout</button>" +
                 "</div></div>";
         found++;
      }
   }

   if (found == 0) {
      html = "<p class='muted'>No exercises match your search.</p>";
   }
   document.getElementById("exercise-grid").innerHTML = html;

   if (found == 1) {
      document.getElementById("result-count").innerHTML = "1 exercise found";
   } else {
      document.getElementById("result-count").innerHTML = found + " exercises found";
   }
}

function chooseGroup(index) {
   activeGroup = groupChoices[index];

   for (var i = 0; i < groupChoices.length; i++) {
      var chip = document.getElementById("chip" + i);
      if (i == index) {
         chip.style.backgroundColor = "#2cc8d8";
         chip.style.color = "#04171a";
      } else {
         chip.style.backgroundColor = "#1f2427";
         chip.style.color = "#f1f5f6";
      }
   }
   showExercises();
}

function useExercise(index) {
   saveValue("selected", index);
   window.location = "workout.html";
}

function start() {

   var options = "";
   for (var i = 0; i < exerciseNames.length; i++) {
      options += "<option value='" + exerciseNames[i] + "'>";
   }
   document.getElementById("exercise-names").innerHTML = options;

   document.getElementById("search").addEventListener("keyup", showExercises, false);
   document.getElementById("search").addEventListener("change", showExercises, false);
   chooseGroup(0);
}

window.addEventListener("load", start, false);
