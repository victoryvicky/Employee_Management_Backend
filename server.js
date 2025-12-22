// // import express from "express";
// // import cors from "cors";
// // import employeeRoutes from "./routes/employeeRoutes.js";

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // // use routes
// // app.use("/api/employees", employeeRoutes);

// // app.listen(5000, () => {
// //   console.log("Server running on port 5000");
// // });
// import express from "express";
// import cors from "cors";
// import employeeRoutes from "./routes/employeeRoutes.js";
// import path from "path";

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ⭐ VERY IMPORTANT → Serve uploads folder
// app.use("/uploads", express.static("uploads"));

// // use routes
// app.use("/api/employees", employeeRoutes);

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });



//2

// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import employeeRoutes from "./routes/employeeRoutes.js";

// dotenv.config();

// const app = express();

// // ✅ Allow only your Vercel frontend
// app.use(cors({
//   origin: "https://employee-management-nine-fawn.vercel.app",
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

// app.use(express.json());

// // ✅ Serve uploads folder (important for images)
// app.use("/uploads", express.static("uploads"));

// // Routes
// app.use("/api/employees", employeeRoutes);

// // ✅ Use Render assigned port
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";

dotenv.config();
connectDB();

const app = express();

// ✅ Allow your Vercel frontend only
app.use(cors({
  origin: "https://employee-management-nine-fawn.vercel.app",
  credentials: true
}));

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/employees", employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
