// src/pages/Subjects.jsx
import { useState, useEffect } from "react";
import supabase from "../lib/supabase";
import toast from "react-hot-toast";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ name: "", code: "" });
  const [editingId, setEditingId] = useState(null);

  async function fetchSubjects() {
    const { data, error } = await supabase
      .from("subjects")
      .select("*")
      .order("name", { ascending: true });

    if (error) toast.error(error.message);
    else setSubjects(data || []);
  }

  async function saveSubject() {
    if (!form.name || !form.code) {
      toast.error("Please fill all fields");
      return;
    }

    const { error } = editingId
      ? await supabase.from("subjects").update(form).eq("id", editingId)
      : await supabase.from("subjects").insert([form]);

    if (error) toast.error(error.message);
    else toast.success(editingId ? "Subject updated!" : "Subject added!");

    setForm({ name: "", code: "" });
    setEditingId(null);
    fetchSubjects();
  }

  async function deleteSubject(id) {
    if (!confirm("Delete this subject?")) return;
    const { error } = await supabase.from("subjects").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted!");
      fetchSubjects();
    }
  }

  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-white p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          📘 Subjects Management
        </h1>

        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          <input
            className="border p-2 rounded w-full sm:w-auto"
            placeholder="Subject Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border p-2 rounded w-full sm:w-auto"
            placeholder="Subject Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />
          <button
            onClick={saveSubject}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        <table className="w-full border text-left">
          <thead>
            <tr className="bg-green-200">
              <th className="p-2">Subject Name</th>
              <th className="p-2">Code</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s) => (
              <tr key={s.id} className="border-t hover:bg-green-50">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.code}</td>
                <td className="p-2 flex gap-2 justify-center">
                  <button
                    onClick={() => {
                      setForm(s);
                      setEditingId(s.id);
                    }}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteSubject(s.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Del
                  </button>
                </td>
              </tr>
            ))}
            {subjects.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No subjects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
