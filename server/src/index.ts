import express, { type Express, type Request, type Response } from "express";
import path from "path";
const app: Express = express();
const port = process.env.PORT || 3000;

app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.use(
  express.static(path.join(import.meta.dirname, "..", "..", "client", "dist")),
);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
