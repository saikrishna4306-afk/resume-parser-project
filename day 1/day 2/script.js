const form = document.getElementById("jobForm");

form.addEventListener("submit", function(event) {

event.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const phone = document.getElementById("phone").value;

const resumeInput = document.getElementById("resume");
const file = resumeInput.files[0];

console.log("Name:", name);
console.log("Email:", email);
console.log("Phone:", phone);
console.log("Uploaded File:", file);

if (file) {

const reader = new FileReader();

reader.onload = function(e) {

const text = e.target.result;

console.log("Resume Text:");
console.log(text);

};

reader.readAsText(file);

} else {

alert("Please upload a resume.");

}

});