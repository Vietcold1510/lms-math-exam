// app/api/subjects/route.ts
import { mockSubjects } from '@/lib/mockdata/subjects';
import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  // Giả lập một chút độ trễ của API
  await new Promise(resolve => setTimeout(resolve, 500));

  // Trả về dữ liệu mock giống hệt cấu trúc bạn định nghĩa trong store
  // (Store của bạn đang mong đợi { data: [...] })
  return NextResponse.json({ data: mockSubjects });
}

// Bạn cũng có thể thêm hàm POST ở đây để xử lý logic "Enroll" sau
// export async function POST(request: Request) {
//   ...
// }