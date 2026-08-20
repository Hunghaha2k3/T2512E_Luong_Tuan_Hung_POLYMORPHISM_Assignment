import { Student } from '../models/student.model';
import { StudentRepositoryInterface } from '../repositories/student.repository.interface';

export class StudentService {
  /**
   * KỸ THUẬT DEPENDENCY INJECTION (Tiêm phụ thuộc):
   * Service không tự tạo `new MySqlStudentRepository()`
   * Thay vào đó, nó nhận vào bất kỳ Repository nào tuân thủ `StudentRepositoryInterface`.
   */
  constructor(private studentRepository: StudentRepositoryInterface) {}

  public async createStudent(studentData: Student): Promise<Student> {
    // 1. Kiểm tra trùng lặp (Cách gọi hoàn toàn không đổi dù là DB nào!)
    const existingStudent = await this.studentRepository.findByEmail(studentData.email);
    if (existingStudent) {
      throw new Error('Email này đã tồn tại trong hệ thống!');
    }

    // 2. Chuẩn hóa dữ liệu
    const normalizedStudent = new Student(
      studentData.rollNumber.trim().toUpperCase(),
      studentData.email.trim().toLowerCase(),
      studentData.fullName.trim(),
      studentData.phone.trim()
    );

    // 3. Lệnh lưu đa hình
    return await this.studentRepository.create(normalizedStudent);
  }

  public async getAllStudents(): Promise<Student[]> {
    return await this.studentRepository.findAll();
  }
}

// import { Student } from '../models/student.model'; // Import Model Student
// import { StudentRepository } from '../repositories/student.repository'; // Import Repository

// export class StudentService {
//   // Khai báo instance của StudentRepository
//   private studentRepository: StudentRepository;

//   constructor() {
//     // Khởi tạo Repository trong constructor
//     this.studentRepository = new StudentRepository();
//   }

//   /**
//    * Nghiệp vụ: Đăng ký sinh viên mới
//    */
//   public async createStudent(studentData: Student): Promise<Student> {
//     // LOGIC NGHIỆP VỤ 1: Kiểm tra xem email đã tồn tại trong CSDL chưa
//     const existingStudent = await this.studentRepository.findByEmail(studentData.email);
//     if (existingStudent) {
//       // Nếu email trùng, quăng lỗi nghiệp vụ
//       throw new Error('Email này đã tồn tại trong hệ thống!');
//     }

//     // LOGIC NGHIỆP VỤ 2: Chuẩn hóa dữ liệu (Ví dụ: Chuyển Email về viết thường, xóa khoảng trắng thừa)
//     const normalizedStudent = new Student(
//       studentData.rollNumber.trim().toUpperCase(),
//       studentData.email.trim().toLowerCase(),
//       studentData.fullName.trim(),
//       studentData.phone.trim()
//     );

//     // Sau khi dữ liệu hợp lệ, gọi Repository để lưu vào CSDL
//     return await this.studentRepository.create(normalizedStudent);
//   }

//   /**
//    * Nghiệp vụ: Lấy danh sách toàn bộ sinh viên
//    */
//   public async getAllStudents(): Promise<Student[]> {
//     // Gọi tầng Repository để lấy danh sách từ CSDL
//     return await this.studentRepository.findAll();
//   }
// }
