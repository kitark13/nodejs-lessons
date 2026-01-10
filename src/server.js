import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const PORT = process.env.PORT ?? 3000;
// console.log(process.env.MY_SECRET);

const app = express();

app.use(cors({ methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"] }));
app.use(helmet());
app.use(express.json({ limit: "10mb" }));

app.get("/test-error", (req, res) => {
  throw new Eror("Whooops, it's an error!!!");
});

const myMiddleware = (req, res, next) => {
  console.log(req.url, req.method);
  next();
};

app.use(myMiddleware);

app.use((req, res, next) => {
  console.log("Second middleware");
  next();
});

app.get("/students", (req, res) => {
  res.status(200).json({ message: "All students!" });
});

app.get("/students/:studentId", (req, res) => {
  const { studentId } = req.params;
  res.status(200).json({ message: `Student with id ${studentId}!` });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";
  res
    .status(500)
    .json({ message: isProd ? "Ooops, it's an error :)" : err.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
