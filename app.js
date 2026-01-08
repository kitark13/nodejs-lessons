// import fs from "node:fs/promises";

// // Top level await
// const data = await fs.readFile("./data.json", "utf-8");
// const json = JSON.parse(data);
// console.log(json[0].name);

// import http from "node:http";

// const PORT = 3000;

// Endpoint
// localhost:3000/
// localhost:3000/health
// localhost:3000/about

// const server = http.createServer((req, res) => {
//   console.log(req.url, req.method);

//   if (req.url === "/" && req.method === "GET") {
//     res.writeHead(200, { "content-type": "application/json" });
//     res.end(JSON.stringify({ message: "Welcome to the home route!" }));
//     return;
//   }

//   if (req.url === "/health" && req.method === "GET") {
//     res.writeHead(200, { "content-type": "application/json" });
//     res.end(JSON.stringify({ status: "OK" }));
//     return;
//   }

//   if (req.url === "/about" && req.method === "DELETE") {
//     res.writeHead(200, { "content-type": "application/json" });
//     res.end(JSON.stringify({ message: "About resource deleted." }));
//     return;
//   }

//   res.writeHead(200, { "content-type": "application/json" });
//   res.end(JSON.stringify({ message: "Hello, Node.js!" }));
// });

// server.listen(PORT, () => {
//   console.log(`Server is running at http://localhost:${PORT}/`);
// });

import express from "express";

const app = express();

// GET localhost:3000/
// GET localhost:3000/health

app.use(express.json());

app.use((req, res, next) => {
  console.log("app.use", req.url, req.method);
  next();
});

app.get("/", (req, res) => {
  console.log("app.get(/");
  res.status(200).json({ message: "Welcome to home route" });
});

app.get("/health", (req, res) => {
  console.log("app.get(/health");
  res.status(200).json({ status: "OK!" });
});

app.get("/notes", (req, res) => {
  res.status(200).json({ message: "All notes" });
});

app.get("/notes/:noteId", (req, res) => {
  console.log(req.params.noteId);
  const { noteId } = req.params;
  res.status(200).json({ message: `Note with id ${noteId}` });
});

app.post("/notes", (req, res) => {
  console.log(req.body);

  const newNote = {
    id: Date.now(),
    completed: false,
    ...req.body,
  };

  res.status(201).json(newNote);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

//gg
