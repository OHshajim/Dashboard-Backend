const express = require("express");
const authWithRole = require("../middleware/authWithRole");
const { getAllContacts, AddContact, fetchContactById, updateContact, deleteContact } = require("../controllers/contactController");
const router = express.Router();

router.get("/", getAllContacts);

router.use(authWithRole("admin"));
router.post("/", AddContact);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);


module.exports = router;
