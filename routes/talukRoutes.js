const express = require("express");
const router = express.Router();
const {
    fetchTaluks,
    createTaluk,
    modifyTaluk,
    removeTaluk,
} = require("../controllers/talukController");

const authWithRole = require("../middleware/authWithRole");


router.get("/", fetchTaluks);

router.use(authWithRole("admin")); // only admins can access
router.post("/", createTaluk);
router.put("/:id", modifyTaluk);
router.delete("/:id", removeTaluk);

module.exports = router;
