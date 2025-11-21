// app/students/classes/components/ClassCard.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useClassStore } from "@/stores/classStore";
import { ClassDto } from "@/types/class";
import { CalendarClock, User, BookOpen, CalendarDays } from "lucide-react";

interface ClassCardProps {
  classItem: ClassDto;
  currentStudentId: number; // Cần prop này để check xem đã enroll chưa
}

export function ClassCard({ classItem, currentStudentId }: ClassCardProps) {
  const enrollClass = useClassStore((state) => state.enrollClass);

  // Kiểm tra xem học sinh này đã nằm trong danh sách đăng ký chưa
  const isEnrolled = classItem.enrolledStudents.some(
    (student) => student.studentId === currentStudentId
  );

  const handleEnroll = () => {
    if (isEnrolled) return;
    enrollClass(classItem.classId, currentStudentId);
  };

  // Format ngày tháng (VD: 25/11/2025)
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("vi-VN");
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow border-t-4 border-t-primary/80">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            {/* Tên lớp học */}
            <CardTitle className="text-xl font-bold">
              {classItem.name}
            </CardTitle>

            {/* Tên môn học (Xử lý null nếu có) */}
            <div className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
              <BookOpen size={14} />
              <span className="font-medium">
                {classItem.subjectTitle || "Môn học chung"}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 flex-1">
        {/* Giáo viên */}
        <div className="flex items-center gap-2 text-sm">
          <User className="h-4 w-4 text-blue-500" />
          <span className="text-slate-700 font-medium">
            GV: {classItem.teacherName}
          </span>
        </div>

        {/* Lịch học */}
        <div className="flex items-center gap-2 text-sm bg-slate-50 p-2 rounded border">
          <CalendarClock className="h-4 w-4 text-orange-500" />
          <span className="font-semibold">{classItem.schedule}</span>
        </div>

        {/* Ngày bắt đầu */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-3 w-3" />
          <span>Bắt đầu: {formatDate(classItem.startDate)}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleEnroll}
          className="w-full"
          variant={isEnrolled ? "secondary" : "default"}
          disabled={isEnrolled}
        >
          {isEnrolled ? "Đã tham gia" : "Đăng ký ngay"}
        </Button>
      </CardFooter>
    </Card>
  );
}
