const express = require("express");
const router = express.Router();
const {
    getAllDesignations,
    getDesignation,
    addDesignation,
    updateDesignation,
    deleteDesignation,
} = require("../controllers/DesignationController");
const authWithRole = require("../middleware/authWithRole");


router.use(authWithRole("admin")); // All level routes for admin only

router.get("/", getAllDesignations);
router.post("/", addDesignation);
router.put("/:id", updateDesignation);
router.delete("/:id", deleteDesignation);

module.exports = router;
