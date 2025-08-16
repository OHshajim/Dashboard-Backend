const express = require("express");
const router = express.Router();
const groupController = require("../controllers/groupController");
const authWithRole = require("../middleware/authWithRole");

router.get("/", groupController.getAllGroups);

router.use(authWithRole("admin")); // Ensure only admin access
router.post("/", groupController.addGroup);
router.put("/:id", groupController.editGroup);
router.delete("/:id", groupController.removeGroup);

module.exports = router;
