const Goals = require("../models/goal");

//controller to create/post a new goal

const createGoal = async (req, res) => {
  try {
    const { title, description, progress } = req.body;
    const goal = await Goals.create({ title, description, progress });
    res.status(201).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//controller to get an existing goal by ID

const getGoalById = async (req, res) => {
  try {
    const goal = await Goals.findById(req.params.id);

    if (!goal) {
      res.status(404).json({ message: "Goal not found" });
    }
    res.status(200).json(goal);
  } catch (err) {
    (res.status(400), json({ error: err.message }));
  }
};

//controller to get all goals
const getAllGoals = async (req, res) => {
  try {
    const goals = await Goals.find();
    res.status(200).json(goals);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//controller to get ongoing goals (progress < 100)
const onGoingGoals = async (req, res) => {
  try {
    const goals = await Goals.find({ progress: { $lt: 100 } });
    console.log("Ongoing Goals Retrieved:", goals);
    res.status(200).json(goals);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// controller to get/read completed goals (progress === 100)
const completedGoals = async (req, res) => {
  try {
    const goals = await Goals.find({ progress: 100 });
    console.log("Completed Gpals Retrieved:", goals);
    res.status(200).json(goals);
  } catch (err) {
    res.status(400).json({ error: err.messsage });
  }
};

//controller to update/patch a goal by ID

const updateGoalProgress = async (req, res) => {
  try {
    const { progress } = req.body;
    if (progress === undefined) {
      return res.status(400).json({ message: "Progress value is required" });
    }

    const progressUpdate = await Goals.findByIdAndUpdate(
      req.params.id,
      { progress },
      { new: true },
    );
    if (!progressUpdate) {
      res.status(404).json({ message: "Goal not found" });
    }
    res.status(200).json(progressUpdate);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// controller to delete a goal by ID
const deleteGoal = async (req, res) => {
  try {
    const deleteGoal = await Goals.findByIdAndDelete(req.params.id);
    if (!deleteGoal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.status(200).json({ message: "Goal deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = {
  createGoal,
  getGoalById,
  getAllGoals,
  deleteGoal,
  updateGoalProgress,
  completedGoals,
  onGoingGoals,
};
