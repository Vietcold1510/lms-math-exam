// app/students/classes/page.tsx
"use client";

import { useEffect } from "react";
import { useClassStore } from "@/stores/classStore";
import { Skeleton } from "@/components/ui/skeleton";
import { ClassCard } from "@/components/students/classes/ClassCard";

export default function StudentClassesPage() {
  const { classes, isLoading, error, fetchClasses } = useClassStore();

  // TODO: Lấy ID thật từ Auth Store của bạn
  const MOCK_CURRENT_STUDENT_ID = 1;

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  if (error) {
    return <div className="p-8 text-center text-red-500">Lỗi: {error}</div>;
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Lớp học đang mở
          </h1>
          <p className="text-muted-foreground mt-1">
            Đăng ký các lớp học phù hợp với lịch trình của bạn.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-[240px] rounded-xl w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((item) => (
            <ClassCard
              key={item.classId}
              classItem={item}
              currentStudentId={MOCK_CURRENT_STUDENT_ID}
            />
          ))}

          {classes.length === 0 && (
            <div className="col-span-full py-12 text-center bg-slate-50 rounded-lg border border-dashed">
              <p className="text-muted-foreground">
                Hiện chưa có lớp học nào khả dụng.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
