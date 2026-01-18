const express = require("express");
const {
  createGoal,
  getGoalById,
  getAllGoals,
  deleteGoal,
  updateGoalProgress,
  completedGoals,
  onGoingGoals,
} = require("../controllers/goalController");

const router = express.Router();

// Route to create a new goal
router.post("/", createGoal);
// Route to get all goals
router.get("/allgoals", getAllGoals);
// Route to get ongoing goals
router.get("/ongoing", onGoingGoals);
// Route to get completed goals
router.get("/completed", completedGoals);
// Route to get Goal by ID
router.get("/:id", getGoalById);
// Route to update goal progress by ID
router.patch("/:id/progressupdate", updateGoalProgress);
// Route to delete a goal by ID
router.delete("/:id/delete", deleteGoal);

module.exports = router;
