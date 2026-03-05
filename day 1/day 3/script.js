const form = document.getElementById("jobForm");

form.addEventListener("submit", function(event){

event.preventDefault();

const fileInput = document.getElementById("resume");
const file = fileInput.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(e){

const text = e.target.result;

console.log("Resume Text:");
console.log(text);

// Email regex
const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/;;
const emailMatch = text.match(emailRegex);

// Phone regex
const phoneRegex = /\d{10}/;
const phoneMatch = text.match(phoneRegex);

if(emailMatch){
document.getElementById("email").value = emailMatch[0];
}

if(phoneMatch){
document.getElementById("phone").value = phoneMatch[0];
}

};

reader.readAsText(file);

}else{

alert("Please upload a resume");

}

});