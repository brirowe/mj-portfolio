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

// add back and next arrows to each row of photos
const backArrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const nextArrow = backArrow.replace("M15 5l-7 7 7 7", "M9 5l7 7-7 7");

document.querySelectorAll(".carousel").forEach((row) => {
  const arrows = document.createElement("div");
  arrows.className = "arrows";
  arrows.innerHTML =
    `<button type="button" aria-label="Previous photo">${backArrow}</button>` +
    `<button type="button" aria-label="Next photo">${nextArrow}</button>`;
  row.after(arrows);
  const [back, next] = arrows.children;

  // move by one photo
  function move(direction) {
    const photo = row.querySelector("figure");
    const gap = parseFloat(getComputedStyle(row).columnGap);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (photo.offsetWidth + gap), behavior: calm ? "auto" : "smooth" });
  }
  back.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));

  // hide the arrows when every photo fits, and fade them at each end
  function update() {
    const extra = row.scrollWidth - row.clientWidth;
    arrows.classList.toggle("hidden", extra < 5);
    back.disabled = row.scrollLeft < 5;
    next.disabled = row.scrollLeft > extra - 5;
  }
  row.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});
