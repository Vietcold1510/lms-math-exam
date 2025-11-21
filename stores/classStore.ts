/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
// 1. Sửa đường dẫn import và tên biến
// Thay vì: import apiClient from '@/lib/apiClient';
import { http } from '@/lib/http'; 
import { ClassDto } from '../types/class';

interface ClassState {
  classes: ClassDto[];
  isLoading: boolean;
  error: string | null;
  fetchClasses: () => Promise<void>;
  enrollClass: (classId: number, studentId: number) => Promise<void>;
}

export const useClassStore = create<ClassState>((set, get) => ({
  classes: [],
  isLoading: false,
  error: null,

  fetchClasses: async () => {
    set({ isLoading: true, error: null });
    try {
      // 2. Sử dụng 'http' thay vì 'apiClient'
      // Lưu ý: http.get trả về AxiosResponse, dữ liệu nằm trong .data
      const response = await http.get<ClassDto[]>('/classes');
      set({ classes: response.data, isLoading: false });
    } catch (err: any) {
      // Vì file http.ts của bạn reject error, bạn bắt lỗi ở đây
      set({ 
        error: err.response?.data?.message || 'Lỗi tải danh sách lớp', 
        isLoading: false 
      });
    }
  },

  enrollClass: async (classId: number, studentId: number) => {
    try {
      // 3. Dùng http để post
      await http.post(`/classes/${classId}/enroll`, {
        studentId: studentId
      });
      
      await get().fetchClasses();
      alert("Đăng ký thành công!");
    } catch (err: any) {
      alert(err.response?.data?.message || "Đăng ký thất bại");
    }
  }
}));