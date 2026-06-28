import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import taskRoutes from './routes/taskRoutes.js'
const app = express();
dotenv.config();
connectDB();

// app.use(cors({
//     origin:[
//         "http://localhost:5173",
//         "https://task-tracker-pi-mauve.vercel.app"
//     ],
//     credentials: true
// }));
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://task-tracker-pi-mauve.vercel.app"
    ],
    credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks",taskRoutes);

const port = process.env.PORT || 5000



app.get("/", (req, res) => {
    res.send("API Working Great Vikash Babu")
});

app.listen(port,()=>{
    console.log(`Server Running On Port ${port}`)
})