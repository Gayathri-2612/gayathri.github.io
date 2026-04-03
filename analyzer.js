function analyze() {

let skillsInput = document.getElementById("skills").value.toLowerCase();

if (skillsInput === "") {
alert("Please enter your skills");
return;
}

let userSkills = skillsInput.split(",").map(skill => skill.trim());

let job = document.getElementById("jobRole").value;


// Job roles and required skills
let jobSkills = {

"Web Developer": ["html","css","javascript","react"],

"Software Developer": ["java","dsa","oop","git"],

"Data Scientist": ["python","machine learning","statistics","pandas"],

"AI Engineer": ["python","deep learning","tensorflow"],

"Cyber Security Analyst": ["networking","linux","ethical hacking"],

"Cloud Engineer": ["aws","docker","kubernetes"],

"DevOps Engineer": ["linux","docker","ci cd"],

"Mobile App Developer": ["java","kotlin","android"],

"UI UX Designer": ["figma","design","prototyping"],

"Machine Learning Engineer": ["python","machine learning","tensorflow"]

};

let requiredSkills = jobSkills[job];

let missingSkills = [];

requiredSkills.forEach(skill => {

if (!userSkills.includes(skill)) {
missingSkills.push(skill);
}

});

// Save data
localStorage.setItem("userSkills", JSON.stringify(userSkills));
localStorage.setItem("missingSkills", JSON.stringify(missingSkills));
localStorage.setItem("selectedJob", job);

// Redirect to dashboard
window.location.href = "dashboard.html";

}