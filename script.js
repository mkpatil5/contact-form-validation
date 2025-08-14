const form = document.getElementById('contactForm');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name || !email || !phone || !message) {
    errorMsg.textContent = "⚠ Please fill out all fields.";
    successMsg.textContent = "";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = "⚠ Please enter a valid email.";
    successMsg.textContent = "";
    return;
  }

  const phonePattern = /^[0-9\-+]{7,15}$/;
  if (!phone.match(phonePattern)) {
    errorMsg.textContent = "⚠ Please enter a valid phone number.";
    successMsg.textContent = "";
    return;
  }

  // Success
  errorMsg.textContent = "";
  successMsg.textContent = "✅ Form submitted successfully!";
  form.reset();
});

