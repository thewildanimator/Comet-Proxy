import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "url";
import { scramjetPath } from "@mercuryworkshop/scramjet/path";
import { epoxyPath } from "@mercuryworkshop/epoxy-transport";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { createServer } from "node:http";

const publicPath = fileURLToPath(new URL("../public/", import.meta.url));

const fastify = Fastify({
  serverFactory: (handler) => {
    return createServer(handler);
  },
});

// serve your custom UI at root
fastify.register(fastifyStatic, {
  root: publicPath,
  decorateReply: true,
});

// serve scramjet, epoxy, baremux under hidden prefixes only
fastify.register(fastifyStatic, {
  root: scramjetPath,
  prefix: "/scram-assets/",
  decorateReply: false,
  index: false, // prevent serving index.html automatically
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

// fallback for 404s
fastify.setNotFoundHandler((req, reply) => {
  return reply.code(404).type("text/html").sendFile("404.html");
});

let port = parseInt(process.env.PORT || "") || 8080;
fastify.listen({ port, host: "0.0.0.0" });
console.log(`Server listening on http://localhost:${port}`);
