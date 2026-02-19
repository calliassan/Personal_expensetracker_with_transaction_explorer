const transactionmodel = require("../models/transactionmodel");

async function dashboard({ userId }) {
  const mongoose = require("mongoose");
  const objectId = new mongoose.Types.ObjectId(userId);
  const totalexpense = await transactionmodel.aggregate([
    {
      $match: { userId: objectId },
    },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  const categorybreakdown = await transactionmodel.aggregate([
    { $match: { userId: objectId } },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
  ]);
  const recentTransactions = await transactionmodel
    .find({ userId })
    .sort({ date: -1 })
    .limit(5);
  return {
    totalExpense: totalexpense[0]?.total || 0,
    categoryBreakdown: categorybreakdown,
    recentTransactions,
  };
}
module.exports = dashboard;
