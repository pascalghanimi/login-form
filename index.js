const checkbox = document.getElementById("checkbox");
const password = document.getElementById("password");

checkbox.addEventListener("click", () => {
  password.type = checkbox.checked ? "text" : "password";
});
