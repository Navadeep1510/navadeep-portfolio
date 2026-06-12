const text = [
"Full Stack Developer",
"AI Enthusiast",
"CSE Student"
];

let count = 0;

setInterval(() => {

document.getElementById("typing").innerHTML =
text[count];

count++;

if(count === text.length){
count = 0;
}

},2000);