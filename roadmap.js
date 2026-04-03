const selectedCareer = localStorage.getItem("selectedCareer");

const roadmapContainer = document.getElementById("roadmapContainer");
const careerTitle = document.getElementById("careerTitle");

careerTitle.innerText = selectedCareer + " Roadmap";

const roadmaps = {

"Web Developer":[
"Learn HTML",
"Learn CSS",
"Learn JavaScript",
"Responsive Design",
"Git & GitHub",
"Frontend Framework (React)",
"Backend Development (Node.js)",
"Database (MongoDB / MySQL)",
"Build Full Stack Projects",
"Deploy Applications"
],

"Data Scientist":[
"Learn Python",
"Statistics & Mathematics",
"Data Analysis (Pandas)",
"Data Visualization",
"Machine Learning",
"Deep Learning",
"Projects with real datasets",
"Kaggle competitions"
],

"AI Engineer":[
"Python Programming",
"Linear Algebra",
"Machine Learning",
"Deep Learning",
"Neural Networks",
"TensorFlow / PyTorch",
"Build AI Models",
"Deploy AI systems"
],

"Cyber Security":[
"Networking Basics",
"Linux Fundamentals",
"Security Fundamentals",
"Ethical Hacking",
"Penetration Testing",
"Security Tools",
"Cyber Security Certifications"
],

"Java Developer":[
"Java Basics",
"OOP Concepts",
"Data Structures",
"Spring Framework",
"REST APIs",
"Database Integration",
"Build Enterprise Applications"
]

};

const steps = roadmaps[selectedCareer];

steps.forEach((step,index)=>{

const div = document.createElement("div");

div.className="step";

div.innerHTML=`
<h3>Step ${index+1}</h3>
<p>${step}</p>
`;

roadmapContainer.appendChild(div);

});