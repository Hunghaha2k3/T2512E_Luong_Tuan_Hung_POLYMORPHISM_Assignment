import { Router } from 'express'; // Import Router từ Express
import { StudentController } from '../controllers/student.controller'; // Import Controller

// Khởi tạo Express Router
const studentRouter = Router();

// Khởi tạo instance của StudentController
const studentController = new StudentController();

// Định tuyến đường dẫn HTTP POST -> Hàm createStudent trong Controller
studentRouter.post('/', studentController.createStudent);

// Định tuyến đường dẫn HTTP GET -> Hàm getAllStudents trong Controller
studentRouter.get('/', studentController.getAllStudents);

// Xuất Router để đăng ký vào file chính index.ts
export default studentRouter;
