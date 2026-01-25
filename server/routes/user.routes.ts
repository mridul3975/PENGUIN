import express from "express";
const router = express.Router();

// /user => GET => Get all users
router.get('/',
	function (req, res) {
		res.json({ message: 'User route is working!' });
	});

// /user => POST => Create new user
router.post("/", (req, res) => {
	try {
		let body = req.body;
		res.json({
			received: true,
			data: body,
		});
	} catch (error) {
		res.status(500).json({
			received: false,
		});
	}
});

export default router;
