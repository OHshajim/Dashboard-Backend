const express = require("express");
const router = express.Router();
const {
    getLevels,
    addLevel,
    editLevel,
    removeLevel,
} = require("../controllers/levelController");
const authWithRole = require("../middleware/authWithRole");


router.use(authWithRole("admin")); // All level routes for admin only

router.get("/", getLevels);
router.post("/", addLevel);
router.put("/:id", editLevel);
router.delete("/:id", removeLevel);

module.exports = router;
