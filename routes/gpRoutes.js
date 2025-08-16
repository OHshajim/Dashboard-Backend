const express = require("express");
const router = express.Router();
const gpController = require("../controllers/gpController");
const authWithRole = require("../middleware/authWithRole");


router.get("/", gpController.getAll);

router.use(authWithRole("admin"));
router.post("/", gpController.create);
router.put("/:id", gpController.update);
router.delete("/:id", gpController.delete);

module.exports = router;
