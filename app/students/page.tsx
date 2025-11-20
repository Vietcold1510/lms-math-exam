// app/students/subjects/page.tsx

import { SubjectList } from "@/app/students/subjects/components/SubjectList";

export default function SubjectsPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Available Subjects</h1>

      {/* SubjectList là Client Component sẽ tự fetch dữ liệu */}
      <SubjectList />
    </div>
  );
}
