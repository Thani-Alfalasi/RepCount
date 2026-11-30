function showDashboard() {
   var workouts = getNumber("workouts");

   document.getElementById("stat-workouts").innerHTML = workouts;
   document.getElementById("stat-streak").innerHTML = currentStreak();
   document.getElementById("stat-volume").innerHTML = getNumber("totalVolume");
   document.getElementById("stat-points").innerHTML = getNumber("points");

   var percent = workouts / 5 * 100;
   if (percent > 100) {
      percent = 100;
   }
   document.getElementById("goal-bar").style.width = percent + "%";
   var shown = workouts;
   if (shown > 5) {
      shown = 5;
   }
   document.getElementById("goal-text").innerHTML = shown + " of 5 workouts";

   var html = "";
   for (var i = 0; i < 3; i++) {
      var date = getText("recentDate" + i);
      if (date != "") {
         html += "<li><span>" + date + " &middot; " + getText("recentSets" + i) + " sets</span>" +
                 "<strong>" + getText("recentVolume" + i) + " kg</strong></li>";
      }
   }
   if (html == "") {
      html = "<li class='muted'>No workouts yet. Press &ldquo;Start workout&rdquo; to log your first one!</li>";
   }
   document.getElementById("recent-list").innerHTML = html;
}

function sampleClicked() {
   loadSampleData();
   showDashboard();
   showMessage("Sample data loaded.");
}

function resetClicked() {
   if (confirm("Delete all saved workouts, points and badges?")) {
      resetAllData();
      showDashboard();
      showMessage("All data cleared.");
   }
}

function start() {
   document.getElementById("btn-sample").addEventListener("click", sampleClicked, false);
   document.getElementById("btn-reset").addEventListener("click", resetClicked, false);
   showDashboard();
}

window.addEventListener("load", start, false);
