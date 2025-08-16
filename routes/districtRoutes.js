const express = require("express");
const router = express.Router();
const {
    fetchDistricts,
    createDistrict,
    modifyDistrict,
    removeDistrict,
} = require("../controllers/districtController");

const authWithRole = require("../middleware/authWithRole");


router.get("/", fetchDistricts);

router.use(authWithRole("admin")); // only admins can access
router.post("/", createDistrict);
router.put("/:id", modifyDistrict);
router.delete("/:id", removeDistrict);

module.exports = router;
