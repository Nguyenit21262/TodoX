import express from 'express';
import tasksRoute from './routes/tasksRouters.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express(); 

app.use(express.json());// middleware để parse json
//mỗi khi có request đến server thì middleware này sẽ tự động chạy trước các route khác. nó giống như 1 trạm kiểm soát

connectDB();

app.use("/api/tasks", tasksRoute);

app.listen(5001, () => {
    console.log('Server is running on port 5001');}
);
