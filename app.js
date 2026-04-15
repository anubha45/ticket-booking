import express from "express";
import cors from "cors";
import bookingRoutes from "./src/modules/booking/booking.routes.js";
import authRoutes from "./src/modules/auth/auth.routes.js";        

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({success: true, message :"Book My Ticket API is running"});
});
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);

export default app; 
