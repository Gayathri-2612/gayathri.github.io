document.addEventListener("DOMContentLoaded", function(){

let userSkills = JSON.parse(localStorage.getItem("userSkills")) || [];
let missingSkills = JSON.parse(localStorage.getItem("missingSkills")) || [];
let job = localStorage.getItem("selectedJob") || "Web Developer";

let jobSkills = {

"Web Developer":["html","css","javascript","react"],
"Software Developer":["java","dsa","oop","git"],
"Data Scientist":["python","machine learning","statistics","pandas"],
"AI Engineer":["python","deep learning","tensorflow"],
"Cyber Security Analyst":["networking","linux","ethical hacking"]

};

let requiredSkills = jobSkills[job] || [];


// PIE CHART

new Chart(document.getElementById("pieChart"),{

type:"pie",

data:{
labels:missingSkills,

datasets:[{

data:missingSkills.map(()=>1),

backgroundColor:[
"#00eaff",
"#6a00ff",
"#ff4d4d",
"#00ff88",
"#ffaa00"
]

}]

}

});



// RADAR CHART

let radarData = requiredSkills.map(skill => userSkills.includes(skill) ? 100 : 0);

new Chart(document.getElementById("radarChart"),{

type:"radar",

data:{
labels:requiredSkills,

datasets:[{

label:"Skill Level",

data:radarData,

backgroundColor:"rgba(0,234,255,0.3)",

borderColor:"#00eaff",

pointBackgroundColor:"#00eaff"

}]

},

options:{
scales:{
r:{
beginAtZero:true,
max:100
}
}
}

});



// PROGRESS BARS

let container = document.getElementById("skillBars");

requiredSkills.forEach(skill => {

let percent = userSkills.includes(skill) ? 100 : 0;

let div = document.createElement("div");

div.className="skill";

div.innerHTML=`

<div class="skill-name">

${skill.toUpperCase()} <span>${percent}%</span>

</div>

<div class="progress">

<div class="progress-bar" style="width:${percent}%"></div>

</div>

`;

container.appendChild(div);

});

});