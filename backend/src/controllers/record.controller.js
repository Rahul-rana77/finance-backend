import RecordModel from "../models/record.model.js";

export const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, note } = req.body;
    const userId = req.user._id;
    const newRecord = new RecordModel({
      user: userId,
      amount,
        type,
        category,
        date,
        note,
    });
    const savedRecord = await newRecord.save();
    res.status(200).json({
         message: "Record created successfully",
         record: savedRecord 
        });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
};

export const getRecords = async (req, res) => {
  try {
    const userId = req.user._id;
    const records = await RecordModel.find({ user: userId }).sort({ date: -1 });
    res.json({
         message: "Records retrieved successfully",
         records 
        });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, type, category, date, note } = req.body;
    const userId = req.user._id;
    const record = await RecordModel.findOne({ _id: id, user: userId });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    record.amount = amount !== undefined ? amount : record.amount;
    record.type = type || record.type;
    record.category = category || record.category;
    record.date = date || record.date;
    record.note = note || record.note;
    const updatedRecord = await record.save();
    res.json({
         message: "Record updated successfully",
         record: updatedRecord 
        });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const record = await RecordModel.findOneAndDelete({ _id: id, user: userId });
    res.json({
         message: "Record deleted successfully",
         record 
        });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const records = await RecordModel.find({ user: req.user._id });

    let totalIncome = 0;
    let totalExpense = 0;

    const categoryTotals = {};

    records.forEach((r) => {
      if (r.type === "income") totalIncome += r.amount;
      else totalExpense += r.amount;

      if (!categoryTotals[r.category]) {
        categoryTotals[r.category] = 0;
      }
      categoryTotals[r.category] += r.amount;
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      categoryTotals
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};