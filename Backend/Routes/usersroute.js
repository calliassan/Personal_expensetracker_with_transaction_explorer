const express = require("express");
const {
  Register,
  Login,
} = require("../controllers/RegisterandLogincontroller");
const router = express.Router();
router.post("/Register", Register);
router.post("/Login", Login);
module.exports = router;
