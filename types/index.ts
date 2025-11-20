// types/index.ts
export interface Teacher {
  user_id: number;
  name: string;
  bio?: string;
}

export interface Subject {
  subject_id: number;
  title: string;
  description?: string;
  teacher_id: number;
  teacher: Teacher; // Giả sử API trả về thông tin teacher đã join
}

// Kiểu dữ liệu cho Lớp học (nếu cần)
export interface Class {
  class_id: number;
  name: string;
  subject_id: number;
  teacher_id: number;
}