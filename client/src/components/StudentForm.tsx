import React, { useState, useEffect } from "react";
import axios from "axios";

interface Student {
  id?: number;
  name: string;
  age: number;
  grade: string;
}

interface Props {
  onClose: () => void;
  onSaved: () => void;
  editStudent?: Student | null;
}

const StudentForm: React.FC<Props> = ({ onClose, onSaved, editStudent }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(0);
  const [grade, setGrade] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setAge(editStudent.age);
      setGrade(editStudent.grade);
    }
  }, [editStudent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const student: Student = { name, age, grade };

    if (editStudent) {
      await axios.put(`http://localhost:8080/students/${editStudent.id}`, student);
    } else {
      await axios.post("http://localhost:8080/students", student);
    }

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">
          {editStudent ? "Sửa sinh viên" : "Thêm sinh viên"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="text"
            placeholder="Lớp"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
