// hide the paintbrush until you scroll down a bit
const brush = document.querySelector(".to-top");

function checkScroll() {
  brush.classList.toggle("hidden", window.scrollY < 500);
}

window.addEventListener("scroll", checkScroll, { passive: true });
checkScroll();

// send the contact form without leaving the page
const form = document.querySelector("#contact-form");
const statusText = document.querySelector("#form-status");
const sendButton = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // the form can't send until the formspree id is added in index.html
  if (form.action.includes("YOUR_FORM_ID")) {
    statusText.textContent = "This form isn't connected yet, so nothing was sent.";
    return;
  }

  sendButton.disabled = true;
  statusText.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("not sent");
    form.reset();
    statusText.textContent = "Thanks! Your note is on its way.";
  } catch (error) {
    statusText.textContent = "That didn't send. Please try again in a minute.";
  }

  sendButton.disabled = false;
});
