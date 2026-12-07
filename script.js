document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-demo-form]");
  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#form-note");
    if (note) note.textContent = "Thanks! This is a static demo, so the message was not sent. Connect a form service to receive messages.";
    form.reset();
  });
});
