import cors from "cors";
import express from "express";
import morgan from "morgan";
import router from "./routes/router";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("tiny"));
app.use(cors());
app.use("/", router);

app.listen(port, () => {
	console.log(`🔥 Server running at http://localhost:${port}.`);
});
