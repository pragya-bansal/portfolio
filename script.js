
document.addEventListener('DOMContentLoaded', function () {

  // 🔹 Initialize EmailJS
  emailjs.init("mcyByQIC3reBXHgte");  

  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const formMsg = document.getElementById('formMessage');

      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill all fields.';
        return;
      }

      formMsg.textContent = 'Sending...';

      emailjs.send(
        "service_dxon56k",        
        "template_ir1mgno",          
        {
          from_name: name,
          from_email: email,
          message: message
        }
      )
      .then(function () {
        formMsg.textContent = "Message sent successfully!";
        form.reset();
      })
      .catch(function (error) {
        formMsg.textContent = "Failed to send. Try again.";
        console.error("EmailJS error:", error);
      });
    });
  }
});
