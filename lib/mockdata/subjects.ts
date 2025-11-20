// lib/mockdata/subjects.ts
import { Subject } from "@/types"; // Import type Subject của bạn

// Đây là dữ liệu JSON của bạn, được định nghĩa là một mảng
export const mockSubjects: Subject[] = [
  {
    subject_id: 1,
    title: "Toán 10 - Đại số",
    description: "Khám phá các hàm số, phương trình, và bất đẳng thức cơ bản.",
    teacher_id: 101,
    teacher: {
      user_id: 101,
      name: "Thầy Hùng",
      bio: "Chuyên gia Đại số và Giải tích."
    }
  },
  {
    subject_id: 2,
    title: "Toán 10 - Hình học",
    description: "Học về vector, tọa độ và các hệ thức lượng trong tam giác.",
    teacher_id: 102,
    teacher: {
      user_id: 102,
      name: "Cô Lan",
      bio: "Chuyên gia Hình học."
    }
  },
  {
    subject_id: 3,
    title: "Toán 11 - Giải tích",
    description: "Giới thiệu về giới hạn, đạo hàm và ứng dụng.",
    teacher_id: 101,
    teacher: {
      user_id: 101,
      name: "Thầy Hùng",
      bio: "Chuyên gia Đại số và Giải tích."
    }
  },
  {
    subject_id: 4,
    title: "Toán 11 - Lượng giác",
    description: "Các công thức và phương trình lượng giác nâng cao.",
    teacher_id: 102,
    teacher: {
      user_id: 102,
      name: "Cô Lan",
      bio: "Chuyên gia Hình học."
    }
  }
];