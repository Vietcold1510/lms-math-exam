// stores/subjectStore.ts
import { create } from 'zustand';
import apiClient from '@/lib/apiClient'; // Đường dẫn tới file axios
import { Subject } from '@/types'; // Đường dẫn tới file types

interface SubjectState {
  subjects: Subject[];
  isLoading: boolean;
  error: string | null;
  fetchSubjects: () => Promise<void>;
  enrollSubject: (subjectId: number) => Promise<void>;
}

export const useSubjectStore = create<SubjectState>((set) => ({
  subjects: [],
  isLoading: false,
  error: null,
  
  // Action để gọi API lấy danh sách môn học
  fetchSubjects: async () => {
    set({ isLoading: true, error: null });
    try {
      // Giả sử API endpoint của bạn là /subjects
      const response = await apiClient.get<{ data: Subject[] }>('/subjects');
      set({ subjects: response.data.data, isLoading: false });
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Failed to fetch subjects';
      set({ error, isLoading: false });
    }
  },

  // Action để xử lý khi nhấn nút "Enroll"
  enrollSubject: async (subjectId: number) => {
    try {
      // Giả sử bạn cần POST đến /enrollments
      // Cần có studentId, bạn có thể lấy từ một store khác (ví dụ: authStore)
      const studentId = 1; // << THAY BẰNG LOGIC LẤY STUDENT ID THỰC TẾ
      
      await apiClient.post('/enrollments', {
        student_id: studentId,
        subject_id: subjectId, // Hoặc class_id tùy vào logic nghiệp vụ
      });

      // (Tùy chọn) Cập nhật lại UI, ví dụ: vô hiệu hóa nút Enroll
      console.log(`Enrolled in subject ${subjectId}`);
      
    } catch (err) {
      console.error('Failed to enroll:', err);
      // Xử lý lỗi (ví dụ: hiển thị Toast)
    }
  },
}));