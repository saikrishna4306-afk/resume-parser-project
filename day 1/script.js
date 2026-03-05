const form = document.getElementById("jobForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);

});