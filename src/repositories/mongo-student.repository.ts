import { Collection, Document } from 'mongodb';
import { getMongoDb } from '../config/mongo';
import { Student } from '../models/student.model';
import { StudentRepositoryInterface } from './student.repository.interface';

/**
 * Định nghĩa cấu trúc BSON Document lưu trữ trong Collection 'students'
 */
interface StudentDocument extends Document {
  _id: string; // Sử dụng rollNumber làm _id (Primary Key) trong MongoDB
  email: string;
  fullName: string;
  phone: string;
  createdAt: Date;
}

/**
 * TÍNH ĐA HÌNH (POLYMORPHISM):
 * Triển khai thao tác dữ liệu thực sự trên MongoDB Atlas
 */
export class MongoStudentRepository implements StudentRepositoryInterface {
  private collectionName = 'students';

  /**
   * Phương thức hỗ trợ lấy Collection 'students' từ Mongo Client Pool
   */
  private async getCollection(): Promise<Collection<StudentDocument>> {
    const db = await getMongoDb();
    return db.collection<StudentDocument>(this.collectionName);
  }

  /**
   * Tạo mới sinh viên vào MongoDB Atlas
   */
  public async create(student: Student): Promise<Student> {
    const collection = await this.getCollection();

    // Chuẩn bị BSON Document để chèn
    const newDoc: StudentDocument = {
      _id: student.rollNumber, // Map rollNumber làm Khóa chính _id
      email: student.email,
      fullName: student.fullName,
      phone: student.phone,
      createdAt: new Date(),
    };

    console.log(`[MongoDB Atlas] ─── Executing: db.students.insertOne({ _id: "${student.rollNumber}" })`);
    
    // Thao tác chèn 1 document
    await collection.insertOne(newDoc);

    return student;
  }

  /**
   * Truy vấn toàn bộ danh sách sinh viên từ MongoDB Atlas
   */
  public async findAll(): Promise<Student[]> {
    const collection = await this.getCollection();

    console.log('[MongoDB Atlas] ─── Executing: db.students.find({})');

    // Lấy toàn bộ documents và chuyển về dạng Array
    const docs = await collection.find().toArray();

    // Convert BSON Document về lại Model Student domain
    return docs.map(
      (doc) => new Student(doc._id, doc.email, doc.fullName, doc.phone)
    );
  }

  /**
   * Tìm kiếm sinh viên theo email trên MongoDB Atlas
   */
  public async findByEmail(email: string): Promise<Student | null> {
    const collection = await this.getCollection();

    console.log(`[MongoDB Atlas] ─── Executing: db.students.findOne({ email: "${email}" })`);

    // Lấy 1 document thỏa mãn điều kiện
    const doc = await collection.findOne({ email: email });

    if (!doc) {
      return null;
    }

    // Convert BSON Document về Model Student domain
    return new Student(doc._id, doc.email, doc.fullName, doc.phone);
  }
}

// /**
//  * TÍNH ĐA HÌNH (POLYMORPHISM) - HÌNH THÁI 2:
//  * Class này thực thi interface theo cơ chế của MongoDB (NoSQL Document BSON)
//  */
// export class MongoStudentRepository implements StudentRepositoryInterface {
//   // Giả lập mảng BSON Documents trong bộ nhớ của MongoDB
//   private mongoCollection: any[] = [];

//   public async create(student: Student): Promise<Student> {
//     console.log('[MongoDB] ─── Executing BSON: db.students.insertOne(...)');
    
//     // Cấu trúc Document dạng NoSQL JSON
//     const document = {
//       _id: student.rollNumber,
//       email: student.email,
//       fullName: student.fullName,
//       phone: student.phone,
//       createdAt: new Date()
//     };

//     this.mongoCollection.push(document);
//     return student;
//   }

//   public async findAll(): Promise<Student[]> {
//     console.log('[MongoDB] ─── Executing BSON: db.students.find({})');
    
//     // Map từ MongoDB Document sang Student Entity
//     return this.mongoCollection.map(doc => new Student(doc._id, doc.email, doc.fullName, doc.phone));
//   }

//   public async findByEmail(email: string): Promise<Student | null> {
//     console.log(`[MongoDB] ─── Executing BSON: db.students.findOne({ email: '${email}' })`);
    
//     const doc = this.mongoCollection.find(d => d.email === email);
//     if (!doc) return null;

//     return new Student(doc._id, doc.email, doc.fullName, doc.phone);
//   }
// }
