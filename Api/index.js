import express from "express";
import cors from "cors";
import { router } from "./src/Controllers/routesController.js";

const app = express();
const port = 7070;

app.use(cors({
  origin: "*",
  exposedHeaders: ['Authorization', 'authorization'],
  credentials: true
}));

app.use(express.json());

app.use("/", router);

app.listen(port, () => {
  console.log(`Servidor escuchando en: http://localhost:${port}`);
});
