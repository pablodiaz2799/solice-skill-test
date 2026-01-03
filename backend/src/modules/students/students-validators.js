const { z } = require("zod");

const createStudentSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  phone: z.string().optional(),
  dob: z.date().optional(),
  currentAddress: z.string().optional(),
  permanentAddress: z.string().optional(),
  fatherName: z.string().optional(),
  fatherPhone: z.string().optional(),
  motherName: z.string().optional(),
  motherPhone: z.string().optional(),
  guardianName: z.string().optional(),
  guardianPhone: z.string().optional(),
  relationOfGuardian: z.string().optional(),
  class_name: z.string().optional(),
  section_name: z.string().optional(),
  roll: z.number().int().positive().optional(),
});

const updateStudentSchema = createStudentSchema.extend({
  name: z.string().optional(),
  email: z.string().email("Invalid email").optional(),
})

const updateStatusSchema = z.object({
  status: z.boolean(),
});

module.exports = { createStudentSchema, updateStudentSchema, updateStatusSchema };