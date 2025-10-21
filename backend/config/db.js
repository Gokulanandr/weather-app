import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;

// mongoose
//   .connect("mongodb://127.0.0.1:27017/TO-DO-MEAN")
//   .then(() => {
//     app.listen(PORT, () =>
//       console.log(`API running on http://localhost:${PORT}`)
//     );
//   })
//   .catch((err) => {
//     console.error("Mongo connection error:", err.message);
//     process.exit(1);
//   });
