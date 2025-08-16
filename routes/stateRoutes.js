const express = require("express");
const router = express.Router();
const {
    fetchStates,
    createState,
    modifyState,
    removeState,
} = require("../controllers/stateController");

const authWithRole = require("../middleware/authWithRole");



router.get("/", fetchStates);

router.use(authWithRole("admin")); // only admins can access
router.post("/", createState);
router.put("/:id", modifyState);
router.delete("/:id", removeState);

module.exports = router;
