
var importantDates = [
    "Internal Exam - 10 March 2026",
    "Assignment Submission - 18 March 2026",
    "Practical Exam - 5 April 2026",
    "Result Declaration - 20 April 2026"
];

var list = 
document.getElementById("dateList");
for(var i = 0; i < 
    importantDates.length; i++) {
    var li = 
    document.createElement("li");
    li.textContent = 
    importantDates[i];
    list.appendChild(li);
}

var savedNote =
localStorage.getItem("myNote");

if (savedNote) {
    document.getElementById("savedNote").
    textContent = savedNote;
}

function saveNote() {
    var notetext = 
    document.getElementById("noteInput").
    value;
    localStorage.setItem("myNote",
        notetext);
    document.getElementById("savedNote").
    textContent = notetext;
    alert("Note saved successfully");
}