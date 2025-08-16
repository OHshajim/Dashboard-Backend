const express = require("express");
const router = express.Router();
const linkedUsersController = require("../controllers/linkedUsersController");
const authWithRole = require("../middleware/authWithRole");

router.get("/", linkedUsersController.getAllLinkedUsers);

router.use(authWithRole("admin")); // Ensure only admin access
router.post("/", linkedUsersController.addLinkedUser);
router.put("/:id", linkedUsersController.editLinkedUser);
router.delete("/:id", linkedUsersController.removeLinkedUser);

module.exports = router;
