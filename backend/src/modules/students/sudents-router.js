const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");
const studentMiddleware = require("./students-middleware");

router.get("", studentController.handleGetAllStudents);
router.post("", studentMiddleware.validateCreateStudent, studentController.handleAddStudent);
router.get("/:id", studentController.handleGetStudentDetail);
router.post("/:id/status", studentMiddleware.validateUpdateStatus, studentController.handleStudentStatus);
router.put("/:id", studentMiddleware.validateUpdateStudent, studentController.handleUpdateStudent);
router.delete("/:id", studentController.handleDeleteStudent);

module.exports = { studentsRoutes: router };
