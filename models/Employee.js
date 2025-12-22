import mongoose from "mongoose";
import Counter from "./Counter.js";

const employeeSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true
  },
  employee_name: {
    type: String,
    maxlength: 30,
    required: true
  },
  employee_id: {
    type: String,
    maxlength: 30,
    required: true
  },
  department: {
    type: String,
    maxlength: 30
  },
  designation: {
    type: String,
    maxlength: 30
  },
  project: {
    type: String,
    maxlength: 30
  },
  type: {
    type: String,
    maxlength: 30
  },
  status: {
    type: String,
    maxlength: 30
  },
  profileImage: {
    type: String,
    maxlength: 30
  }
}, { timestamps: true });


// ✅ Auto-increment ID before save
employeeSchema.pre("save", async function (next) {
  if (this.id) return next();

  const counter = await Counter.findOneAndUpdate(
    { name: "employee_id" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
  next();
});

export default mongoose.model("Employee", employeeSchema);
