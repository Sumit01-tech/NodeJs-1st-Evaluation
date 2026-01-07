const express = require("express");
const verifyApiKey = require("../middleware/verifyApiKey");
const taskController = require("../controllers/task.controller");

const router = express.Router();
router.use(verifyApiKey);

router.get("/", taskController.getAllTasks);
router.get("/:id", taskController.getAllTaskById);
router.post("/", taskController.createTask);
router.put("/:id", taskController.updateTask);
router.patch("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;