import express from "express";
import userRoutes from "./user.routes";

const router = express.Router();

router.get("/", (_req, res) => {
	res.send("Hello World! This is the root route.");
});

router.use("/user", userRoutes);

export default router;
