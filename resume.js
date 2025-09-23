// Define Variables
let myName = "Wesley";
let title = "Student";
let education = "Oral Roberts University";
let experience = "Produce Clerk, Sales Associate, and Student";
let skills = ["Basketball", "Smart", "Hardworking", "Determined"];
let skillsList = document.createElement("ul");

for (let i = 0; i < skills.length; i++) {
    let li = document.createElement("li");
    li.textContent = skills[i];
    skillsList.appendChild(li);
}
let skillsElement = document.getElementById("skills");
skillsElement.textContent = ""; // clears "skills go here"
skillsElement.appendChild(skillsList);

// Connect Variables to the HTML (ligaments)
document.getElementById("my-name").textContent = myName;
document.getElementById("title").textContent = title;
document.getElementById("experience").textContent = experience;
document.getElementById("education").textContent = education;

function showFunFact() {
 alert("Fun Fact: I CAN JUGGLE!");
}