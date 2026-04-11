import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import router from "./routes/router";

const app = express();
const PORT = 3000;
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("tiny"));

const corsOptions = {
	origin: ["http://localhost:5173", 'https://penguin-drab-iota.vercel.app'],
	credentials: true,
	methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use("/", router);

app.listen(port, () => {
	console.log(`🔥 Server running at http://localhost:${port}.`);
});
