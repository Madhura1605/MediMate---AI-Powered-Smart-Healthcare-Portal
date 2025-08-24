const express = require("express");
const router = express.Router();
const { getDoctorsByDisease } = require("../controllers/doctorController");

router.get("/doctors", getDoctorsByDisease);

module.exports = router;