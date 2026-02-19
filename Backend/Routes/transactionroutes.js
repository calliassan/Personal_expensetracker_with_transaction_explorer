const express = require("express");
const { userAuth } = require("../Middleware/userauth");
const {
  Addtransaction,
  getTransactions,
  getsingtransaction,
  updatetransaction,
  deletetransaction,
} = require("../controllers/transactioncontroller.js");
const {
  getdashboard,
} = require("../controllers/dashboardaggregationcontroller.js");
const router = express.Router();
router.post("/addtransaction", userAuth, Addtransaction);
router.get("/", userAuth, getTransactions);
router.get("/:id", userAuth, getsingtransaction);
router.put("/:id", userAuth, updatetransaction);
router.delete("/delete/:id", userAuth, deletetransaction);
router.get("/dashboard/summary", userAuth, getdashboard);
module.exports = router;
