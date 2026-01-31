import express from "express";
import morgan from "morgan";
import router from "./routes/router";
import cors from "cors";
import { env } from "./lib/utils/env";

const app = express();
const port = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("tiny"));
app.use(cors());
app.use("/", router);

app.listen(port, () => {
	console.log(`🔥 Server running at http://localhost:${port}.`);
});
