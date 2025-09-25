import React from "react";
import type { Student } from "./StudentManager";

interface Props {
  student: Student;
  onDelete: (id: number) => void;
  onEdit: (student: Student) => void;
}

export const StudentCard: React.FC<Props> = ({ student, onDelete, onEdit }) => {
  return (
    <div className="border rounded p-3 shadow flex justify-between items-center">
      <div>
        <p className="font-semibold">{student.name}</p>
        <p className="text-sm text-gray-500">
          Age: {student.age} - Grade: {student.grade}
        </p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(student)} className="p-1 hover:text-blue-500">
          ✏️
        </button>
        <button
          onClick={() => onDelete(student.id)}
          className="p-1 hover:text-red-500"
        >
          🗑
        </button>
      </div>
    </div>
  );
};
