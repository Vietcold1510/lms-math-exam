// app/students/subjects/components/SubjectCard.tsx
"use client";

import { Subject } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSubjectStore } from "@/stores/subjectStore";
import { Badge } from "@/components/ui/badge";

interface SubjectCardProps {
  subject: Subject;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  // Lấy action `enrollSubject` từ store
  const enrollSubject = useSubjectStore((state) => state.enrollSubject);

  const handleEnroll = () => {
    // Gọi action khi nhấn nút
    enrollSubject(subject.subject_id);
  };

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <CardTitle>{subject.title}</CardTitle>
        <CardDescription>
          {subject.description?.substring(0, 100)}...
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="outline">GV: {subject.teacher.name}</Badge>
        {/* Bạn có thể thêm thông tin Class ở đây nếu API trả về */}
      </CardContent>
      <CardFooter>
        <Button onClick={handleEnroll} className="w-full">
          Enroll
        </Button>
      </CardFooter>
    </Card>
  );
}
