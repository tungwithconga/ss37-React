import React, { useEffect, useState } from "react";
import axios from "axios";
import StudentForm from "./StudentForm";
import { StudentCard } from "./StudentCard";
import Loading from "./Loading";

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
}

const StudentManager: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [filterGrade, setFilterGrade] = useState("Tất cả");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteName, setDeleteName] = useState<string>("");

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Student[]>("http://localhost:8080/students");
      setStudents(res.data);

      setTimeout(() => {
        setLoading(false);
      }, 1200);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleConfirmDelete = async () => {
    if (deleteId !== null) {
      setLoading(true);
      try {
        await axios.delete(`http://localhost:8080/students/${deleteId}`);
        fetchStudents();
      } catch (error) {
        console.error("Lỗi khi xóa:", error);
        setLoading(false);
      } finally {
        setConfirmOpen(false);
        setDeleteId(null);
        setDeleteName("");
      }
    }
  };

  let filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filterGrade !== "Tất cả") {
    filtered = filtered.filter((s) => s.grade === filterGrade);
  }

  filtered.sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
    <div className="max-w-3xl mx-auto relative">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        🎓 Student Manager
      </h1>

      {loading && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
          <Loading />
        </div>
      )}

      {confirmOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Xác nhận</h2>
            <p className="mb-6">
              Bạn có chắc chắn muốn xóa sinh viên{" "}
              <span className="font-bold text-red-600">{deleteName}</span>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setConfirmOpen(false);
                  setDeleteId(null);
                  setDeleteName("");
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => {
            setEditStudent(null);
            setShowForm(true);
          }}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          ADD STUDENT
        </button>
        <input
          type="text"
          placeholder="Tìm theo tên"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2 py-1 rounded w-full"
        />
        <select
          value={filterGrade}
          onChange={(e) => setFilterGrade(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option>Tất cả</option>
          <option>10A1</option>
          <option>10A2</option>
          <option>11B1</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="asc">Name A → Z</option>
          <option value="desc">Name Z → A</option>
        </select>
        <button
          onClick={() => {
            setSearch("");
            setFilterGrade("Tất cả");
            setSortOrder("asc");
          }}
          className="border px-3 py-1 rounded bg-gray-100"
        >
          CLEAR
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onDelete={(id) => {
              setDeleteId(id);
              setDeleteName(student.name);
              setConfirmOpen(true);
            }}
            onEdit={(s) => {
              setEditStudent(s);
              setShowForm(true);
            }}
          />
        ))}
      </div>

      {showForm && (
        <StudentForm
          editStudent={editStudent}
          onClose={() => setShowForm(false)}
          onSaved={fetchStudents}
        />
      )}
    </div>
  );
};

export default StudentManager;
