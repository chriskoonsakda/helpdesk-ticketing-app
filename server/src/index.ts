import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();
const port = process.env.PORT || 3000;

app.get('/api/health', (req: Request, res: Response) => {
  let health = {"status": "ok"};
  res.json(health);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});