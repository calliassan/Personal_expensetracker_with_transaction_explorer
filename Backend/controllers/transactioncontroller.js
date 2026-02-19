const transactionmodel = require("../models/transactionmodel");
const { Transactionclass } = require("../Service/transactionservice");

async function Addtransaction(req, res) {
  console.log("REQ BODY:", req.body);
  console.log("USER:", req.user);
  try {
    const addedtransaction = await Transactionclass.addtransaction({
      ...req.body,
      userId: req.user.userId,
    });
    res.status(200).json({
      data: addedtransaction,
      message: "Transaction added successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function getTransactions(req, res) {
  try {
    const result = await Transactionclass.getTransactions({
      userId: req.user.userId,
      query: req.query,
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function getsingtransaction(req, res) {
  console.log(req.params);
  try {
    const result = await Transactionclass.getsingletransaction({
      userId: req.user.userId,
      transactionId: req.params.id,
    });
    res.status(200).json({ data: result, message: "Successful fetched" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function updatetransaction(req, res) {
  const updatedreqbody = req.body;
  try {
    const result = await Transactionclass.UpdateTrans({
      userId: req.user.userId,
      transactionId: req.params.id,
      updateData: updatedreqbody,
    });
    res.status(200).json({ data: result, message: "Updated successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function deletetransaction(req, res) {
  try {
    const result = await Transactionclass.deleteTrans({
      UserId: req.user.userId,
      transactionId: req.params.id,
    });
    res.status(200).json({ data: result, message: "Deleted transaction" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = {
  Addtransaction,
  getTransactions,
  getsingtransaction,
  updatetransaction,
  deletetransaction,
};
