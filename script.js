const passwordInput = document.getElementById("password");
const strengthDisplay = document.getElementById("strength");
const toggleBtn = document.getElementById("toggle");

toggleBtn.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  toggleBtn.textContent = type === "password" ? "Show" : "Hide";
});

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  checkStrength(password);
});

function checkStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[\W]/.test(password)) strength++;

  if (password.length === 0) {
    strengthDisplay.textContent = "";
    strengthDisplay.className = "";
    return;
  }

  if (strength <= 1) {
    strengthDisplay.textContent = "Weak";
    strengthDisplay.className = "weak";
  } else if (strength === 2 || strength === 3) {
    strengthDisplay.textContent = "Medium";
    strengthDisplay.className = "medium";
  } else {
    strengthDisplay.textContent = "Strong";
    strengthDisplay.className = "strong";
  }
}
