import { Request, Response } from 'express'; // Import kiểu Request và Response của Express
import { StudentService } from '../services/student.service'; // Import Service

import { MySqlStudentRepository } from '../repositories/mysql-student.repository';

import { MongoStudentRepository } from '../repositories/mongo-student.repository';

export class StudentController {
  private studentService: StudentService;

  constructor() {
    // =========================================================================
    // Muốn dùng MySQL? Truyền new MySqlStudentRepository()
    // Muốn chuyển sang MongoDB? Chỉ cần đổi dòng dưới thành new MongoStudentRepository()
    // =========================================================================
    
    // const repository = new MySqlStudentRepository();
    // const repository = new InMemoryStudentRepository();
    const repository = new MongoStudentRepository(); // <--- Đổi CSDL chỉ với 1 dòng này!
    this.studentService = new StudentService(repository);
  }

  /**
   * API Handler: Tạo sinh viên mới
   * POST /api/v1/students
   */
  public createStudent = async (req: Request, res: Response): Promise<Response> => {
    try {
      // 1. Trích xuất dữ liệu gửi lên từ req.body
      const { rollNumber, email, fullName, phone } = req.body;

      // // 2. Kiểm tra sơ bộ các trường bắt buộc (Input Validation)
      // if (!rollNumber || !email || !fullName || !phone) {
      //   return res.status(400).json({
      //     success: false,
      //     message: 'Vui lòng điền đầy đủ thông tin: rollNumber, email, fullName, phone.',
      //   });
      // }

      // 3. Gọi tầng Service để xử lý nghiệp vụ
      const newStudent = await this.studentService.createStudent({
        rollNumber,
        email,
        fullName,
        phone,
      });

      // 4. Trả về Response thành công (HTTP Status 201 Created)
      return res.status(201).json({
        success: true,
        message: 'Tạo sinh viên mới thành công!',
        data: newStudent,
      });
    } catch (error: any) {
      // Trả về Response lỗi (HTTP Status 400 Bad Request)
      return res.status(400).json({
        success: false,
        message: error.message || 'Có lỗi xảy ra khi tạo sinh viên.',
      });
    }
  };

  /**
   * API Handler: Lấy danh sách sinh viên
   * GET /api/v1/students
   */
  public getAllStudents = async (_req: Request, res: Response): Promise<Response> => {
    try {
      // Gọi tầng Service lấy danh sách
      const students = await this.studentService.getAllStudents();

      // Trả về Response thành công (HTTP Status 200 OK)
      return res.status(200).json({
        success: true,
        total: students.length,
        data: students,
      });
    } catch (error: any) {
      // Trả về Response lỗi Server (HTTP Status 500 Internal Server Error)
      return res.status(500).json({
        success: false,
        message: error.message || 'Lỗi hệ thống khi lấy danh sách sinh viên.',
      });
    }
  };
}
