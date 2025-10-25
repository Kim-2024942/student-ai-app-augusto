import { useState, useEffect } from "react";
import supabase from "../lib/supabase";
import toast from "react-hot-toast";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ student_id: "", name: "", email: "", course: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students
  async function fetchStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("student_id", { ascending: true });

    if (error) toast.error(`Fetch error: ${error.message}`);
    else setStudents(data || []);
  }

  // Save student (Add or Update)
  async function saveStudent() {
    if (!form.student_id || !form.name || !form.email || !form.course)
      return toast.error("Please fill all fields");

    try {
      if (editingId) {
        const { error } = await supabase
          .from("students")
          .update(form)
          .eq("id", editingId);
        if (error) throw error;
        toast.success("Student updated!");
      } else {
        const { error } = await supabase.from("students").insert([form]);
        if (error) throw error;
        toast.success("Student added!");
      }

      setForm({ student_id: "", name: "", email: "", course: "" });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      toast.error(`Save failed: ${err.message}`);
    }
  }

  // Delete student
  async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;
    const { error } = await supabase.from("students").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Student deleted!");
      fetchStudents();
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-300 to-blue-500 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-700 drop-shadow-md">
          👩‍🎓 Student Management System
        </h1>

        {/* Form Section */}
        <div className="grid sm:grid-cols-5 gap-3 mb-6 bg-blue-50 p-4 rounded-xl shadow-inner">
          <input
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Student ID"
            value={form.student_id}
            onChange={(e) => setForm({ ...form, student_id: e.target.value })}
          />
          <input
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Course"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          />
          <button
            onClick={saveStudent}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2 transition-all"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-lg">
          <table className="w-full border-collapse rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 text-left">Student ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Course</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((s, index) => (
                  <tr
                    key={s.id}
                    className={`${
                      index % 2 === 0 ? "bg-white" : "bg-blue-50"
                    } hover:bg-blue-100 transition`}
                  >
                    <td className="p-3">{s.student_id}</td>
                    <td className="p-3">{s.name}</td>
                    <td className="p-3">{s.email}</td>
                    <td className="p-3">{s.course}</td>
                    <td className="p-3 flex gap-2 justify-center">
                      <button
                        onClick={() => {
                          setForm({
                            student_id: s.student_id,
                            name: s.name,
                            email: s.email,
                            course: s.course,
                          });
                          setEditingId(s.id);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStudent(s.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center p-6 text-gray-500 italic"
                  >
                    No students found. Add a new one above.
                  </td>
                </tr>
              )}  
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
