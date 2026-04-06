let form = document.getElementById("form");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirmpassword = document.getElementById("cpassword").value;

if (name === "") {
document.getElementById("nameerror").innerText = "name required";
} else {
document.getElementById("nameerror").innerText = "";
}

if (email === "") {
document.getElementById("emailerror").innerText = "email required";
} else {
document.getElementById("emailerror").innerText = "";
}

if (password.length < 6) {
document.getElementById("passworderror").innerText = "password must be 6 letters";
} else {
document.getElementById("passworderror").innerText = "";
}

if (confirmpassword !== password) {
document.getElementById("cpassworderror").innerText = "password not match";
} else {
document.getElementById("cpassworderror").innerText = "";
}






});