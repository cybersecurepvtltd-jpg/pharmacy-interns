
/* Navigate to candidate registration */

function goNext() {
  window.location.href = "details.html";
}

/* Handle demo form submission */

const form = document.getElementById("candidateForm");

if (form) {

  form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Hide the form
    form.hidden = true;

    // Display demo message
    const result = document.getElementById("result");

    result.hidden = false;

    // Scroll to the message
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}
