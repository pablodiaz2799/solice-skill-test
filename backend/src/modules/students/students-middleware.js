const studentsValidators = require("./students-validators");
const { ApiError } = require("../../utils");

const validateCreateStudent = (req, _res, next) => {
  try {
    studentsValidators.createStudentSchema.parse(req.body);
    next();
  } catch (error) {
    throw new ApiError(400, 'Validation failed');
  }
};

const validateUpdateStudent = (req, _res, next) => {
  try {
    studentsValidators.updateStudentSchema.parse(req.body);
    next();
  } catch (error) {
    throw new ApiError(400, 'Validation failed');
  }
};

const validateUpdateStatus = (req, _res, next) => {
  try {
    studentsValidators.updateStatusSchema.parse(req.body);
    next();
  } catch (error) {
    throw new ApiError(400, 'Validation failed');
  }
};

module.exports = { validateCreateStudent, validateUpdateStudent, validateUpdateStatus };