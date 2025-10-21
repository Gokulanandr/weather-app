import mongoose from "mongoose";

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    temp: Number,
    condition: String,
    humidity: Number,
    windSpeed: Number,
    visibility: Number,
    pressure: Number,
    feelsLike: Number,
    icon: String,
  },
  { timestamps: true }
);

export default mongoose.model("City", citySchema);
