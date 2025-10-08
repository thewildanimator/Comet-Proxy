// basic example: a button that logs something
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("test-button");

  if (button) {
    button.addEventListener("click", async () => {
      console.log("button clicked");

      // example: call your proxy backend
      try {
        const res = await fetch("/api/test"); // placeholder endpoint
        const data = await res.json();
        console.log("backend response:", data);
      } catch (err) {
        console.error("failed to fetch from proxy backend", err);
      }
    });
  }
});
