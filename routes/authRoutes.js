const express = require("express");
const router = express.Router();

const adminRegister = require("../controllers/authController/admin/adminRegister");
const adminLogin = require("../controllers/authController/admin/adminLogin");
const clientLogin = require("../controllers/authController/client/clientLogin");
const clientRegister = require("../controllers/authController/client/clientRegister");
const clientPasswordUpdate = require("../controllers/authController/client/clientPasswordUpdate");

//for admin authentication routes
router.post("/admin-login", adminLogin);
router.post("/admin-register", adminRegister);

// for client authentication routes
router.post("/client-login", clientLogin);
router.post("/client-register", clientRegister);
router.put("/client-changePassword", clientPasswordUpdate);

module.exports = router;
