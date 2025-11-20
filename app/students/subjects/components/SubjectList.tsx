// app/students/subjects/components/SubjectList.tsx
"use client";

import { useEffect } from "react";
import { useSubjectStore } from "@/stores/subjectStore";
import { SubjectCard } from "./SubjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export function SubjectList() {
  // Lấy state và actions từ store
  const { subjects, isLoading, error, fetchSubjects } = useSubjectStore();

  // Gọi API khi component được mount
  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  // Xử lý trạng thái Loading
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[250px] w-full" />
        ))}
      </div>
    );
  }

  // Xử lý trạng thái Lỗi
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  // Hiển thị danh sách
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {subjects.map((subject) => (
        <SubjectCard key={subject.subject_id} subject={subject} />
      ))}
    </div>
  );
}
