const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  const { name, className, section, roll, deleted = false, page = 1, limit = 10 } = req.query;
  const students = await getAllStudents({ name, className, section, roll, deleted, page, limit });
  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;
  const student = await addNewStudent(payload);
  res.json({ student });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const payload = req.body;
  const { id } = req.params;
  const student = await updateStudent({ ...payload, userId: id });
  res.json({ student });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = await getStudentDetail(id);
  res.json({ student });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const { id: userId } = req.params;
  const { id: reviewerId } = req.user;
  const { status } = req.body;
  const student = await setStudentStatus({ userId, reviewerId, status });
  res.json({ student });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
  const { id: userId } = req.params;
  const { id: reviewerId } = req.user;
  const student = await setStudentStatus({ userId, reviewerId, status: false });
  res.json({ student });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
  handleDeleteStudent,
};
