"use strict";

/**
 * @type {HTMLButtonElement}
 */
const testButton = document.getElementById("test-button");
/**
 * @type {HTMLParagraphElement}
 */
const status = document.getElementById("status");

/**
 * lazy load scramjet controller only when needed
 */
let scramjet;
let connection;

async function initScramjet() {
  if (scramjet) return; // already initialized

  // dynamically import scramjet and baremux
  const { ScramjetController } = await import("/scram/scramjet.all.js");
  const { BareMuxConnection } = await import("/baremux/worker.js");

  scramjet = new ScramjetController({
    files: {
      wasm: "/scram/scramjet.wasm.wasm",
      all: "/scram/scramjet.all.js",
      sync: "/scram/scramjet.sync.js",
    },
  });

  await scramjet.init();

  connection = new BareMuxConnection("/baremux/worker.js");
}

/**
 * handle test backend click
 */
testButton.addEventListener("click", async () => {
  status.textContent = "Initializing proxy backend…";

  try {
    await initScramjet();
  } catch (err) {
    status.textContent = `Failed to init backend: ${err}`;
    console.error(err);
    return;
  }

  // example: encode a test URL
  const testUrl = "https://example.com";
  const encoded = scramjet.encodeUrl(testUrl);

  status.textContent = `Backend ready! Encoded test URL: ${encoded}`;

  // here you could add iframe or fetch to actually test
});
