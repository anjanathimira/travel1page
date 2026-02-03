const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validate();
});

function validate() {
  let valid = true;

  valid &= check("fname", "First name required");
  valid &= check("lname", "Last name required");
  valid &= checkEmail("email");
  valid &= check("phone", "Phone required");
  valid &= check("message", "Message required");

  if (valid) {
    alert("Message sent successfully!");
    form.reset();
  }
}

function check(id, msg) {
  const input = document.getElementById(id);
  const small = input.nextElementSibling;

  if (input.value.trim() === "") {
    small.innerText = msg;
    small.style.visibility = "visible";
    return false;
  }
  small.style.visibility = "hidden";
  return true;
}

function checkEmail(id) {
  const input = document.getElementById(id);
  const small = input.nextElementSibling;
  const regex = /^\S+@\S+\.\S+$/;

  if (!regex.test(input.value)) {
    small.innerText = "Invalid email address";
    small.style.visibility = "visible";
    return false;
  }
  small.style.visibility = "hidden";
  return true;
}
