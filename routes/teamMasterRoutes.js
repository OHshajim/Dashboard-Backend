const express = require("express");
const router = express.Router();
const teamController = require("../controllers/teamMasterController");
const authWithRole = require("../middleware/authWithRole");

router.get("/", teamController.getAll);

router.use(authWithRole("admin"));
router.post("/", teamController.create);
router.put("/:id", teamController.update);
router.delete("/:id", teamController.delete);

module.exports = router;