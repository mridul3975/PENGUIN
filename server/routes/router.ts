import express from "express";
import eventRoutes from "./event.routes";
import userRoutes from "./user.routes";

const router = express.Router();

router.get("/", (_req, res) => {
	res.send("OK");
});

router.use("/user", userRoutes);
router.use("/event", eventRoutes);
export default router;
