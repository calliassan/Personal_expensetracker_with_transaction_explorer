const transactionmodel = require("../models/transactionmodel");
class Transactionclass {
  constructor() {}

  static async addtransaction(data) {
    const objectadded = new transactionmodel(data);
    try {
      const response = objectadded.save();
      return response;
    } catch (error) {
      throw new Error("Transaction not added");
    }
  }
  static async getTransactions({ userId, query }) {
    const {
      page = 1,
      limit = 5,
      search,
      category,
      minAmount,
      maxAmount,
      startDate,
      endDate,
    } = query;

    const filter = { userId };

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    if (minAmount || maxAmount) {
      filter.amount = {};
      if (minAmount) filter.amount.$gte = Number(minAmount);
      if (maxAmount) filter.amount.$lte = Number(maxAmount);
    }

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const transactions = await transactionmodel
      .find(filter)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await transactionmodel.countDocuments(filter);

    return {
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: transactions,
    };
  }
  static async getsingletransaction({ userId, transactionId }) {
    const transaction = await transactionmodel.findOne({
      _id: transactionId,
      userId,
    });
    if (!transaction) {
      throw new Error("No transaction found");
    }
    return transaction;
  }
  static async UpdateTrans({ userId, transactionId, updateData }) {
    try {
      const updated = await transactionmodel.findOneAndUpdate(
        {
          _id: transactionId,
          userId,
        },
        updateData,
        { new: true },
      );
      if (!updated) {
        throw new Error("Transaction not found");
      } else {
        return updated;
      }
    } catch (error) {
      throw new Error("check the entries again");
    }
  }
  static async deleteTrans({ userId, transactionId }) {
    try {
      const result = await transactionmodel.findOneAndDelete({
        userId,
        _id: transactionId,
      });
      return result;
    } catch (error) {
      throw new Error("cant delete, login again");
    }
  }
}

module.exports = { Transactionclass };
