const express = require("express");
const router = express.Router();
const wardController = require("../controllers/wardController");
const authWithRole = require("../middleware/authWithRole");


router.get("/", wardController.getAll);

router.use(authWithRole("admin")); // Ensure only admin access
router.post("/", wardController.create);
router.put("/:id", wardController.update);
router.delete("/:id", wardController.delete);

module.exports = router;
