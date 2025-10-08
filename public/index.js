import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "url";
import path from "path";
import { createServer } from "node:http";

// === paths ===
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicPath = path.join(__dirname, "../public");        // your custom UI
const scramFilesPath = path.join(__dirname, "../scram-files"); // all scramjet files moved here
const epoxyPath = path.join(__dirname, "../node_modules/@mercuryworkshop/epoxy-transport");
const baremuxPath = path.join(__dirname, "../node_modules/@mercuryworkshop/bare-mux/node");

const fastify = Fastify({
  serverFactory: (handler) => {
    return createServer(handler);
  },
});

// === serve custom UI at root ===
fastify.register(fastifyStatic, {
  root: publicPath,
  decorateReply: true,
  index: "index.html", // serve your index.html
});

// === serve scramjet, epoxy, baremux under hidden prefixes ===
fastify.register(fastifyStatic, {
  root: scramFilesPath,
  prefix: "/scram-assets/",
  decorateReply: false,
  index: false, // prevent index.html from being served automatically
});

fastify.register(fastifyStatic, {
  root: epoxyPath,
  prefix: "/epoxy/",
  decorateReply: false,
  index: false,
});

fastify.register(fastifyStatic, {
  root: baremuxPath,
  prefix: "/baremux/",
  decorateReply: false,
  index: false,
});

// === fallback for 404s ===
fastify.setNotFoundHandler((req, reply) => {
  return reply.code(404).type("text/html").sendFile("404.html");
});

// === listen ===
const port = parseInt(process.env.PORT || "") || 8080;
fastify.listen({ port, host: "0.0.0.0" });
console.log(`Server listening on http://localhost:${port}`);
