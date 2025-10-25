import { useState, useEffect } from "react";
import supabase from "../lib/supabase";
import { studentsAnalyzer } from "../lib/ai";
import { PDFViewer } from "@react-pdf/renderer";
import StudentReportDocument from "../pdfTemplates/StudentReportDocument";

export default function Grades() {
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [grades, setGrades] = useState([]);
  const [aiReport, setAiReport] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🧠 Load subjects on start
  useEffect(() => {
    fetchSubjects();
  }, []);

  // Fetch subjects (auto-create 5 if missing)
  const fetchSubjects = async () => {
    const { data, error } = await supabase.from("subjects").select("*");
    if (error) return console.error(error);

    if (!data || data.length === 0) {
      const sampleSubjects = [
        { name: "IT PROF" },
        { name: "IT ELEC" },
        { name: "FBA" },
        { name: "IAS" },
        { name: "PF" },
      ];
      await supabase.from("subjects").insert(sampleSubjects);
      setSubjects(sampleSubjects);
    } else {
      setSubjects(data);
    }
  };

  // 🧾 Fetch students for subject or generate demo data
  const fetchStudentsForSubject = async (subjectId) => {
    setLoading(true);

    // Demo: 5 students (4 pass, 1 fail)
    const demoStudents = [
      { id: 1, name: "KIM P. AUGUSTO", prelim: 88, midterm: 90, semi_final: 87, finals: 92 },
      { id: 2, name: "KYL ABREGONDO", prelim: 85, midterm: 80, semi_final: 84, finals: 88 },
      { id: 3, name: "DIRK LATO", prelim: 70, midterm: 65, semi_final: 60, finals: 68 }, // failed
      { id: 4, name: "RICHARD AGBONISA", prelim: 89, midterm: 91, semi_final: 90, finals: 94 },
      { id: 5, name: "JM CABUG", prelim: 82, midterm: 83, semi_final: 85, finals: 80 },
    ];

    // Fake “grades” table entry simulation
    setGrades(
      demoStudents.map((s) => ({
        id: s.id,
        students: { name: s.name },
        prelim: s.prelim,
        midterm: s.midterm,
        semi_final: s.semi_final,
        finals: s.finals,
      }))
    );

    setLoading(false);
  };

  // Update grade field
  const handleGradeChange = (index, field, value) => {
    const updated = [...grades];
    updated[index][field] = value;
    setGrades(updated);
  };

  // Compute average
  const calculateAverage = (g) => {
    const vals = [
      Number(g.prelim || 0),
      Number(g.midterm || 0),
      Number(g.semi_final || 0),
      Number(g.finals || 0),
    ];
    return (vals.reduce((a, b) => a + b, 0) / 4).toFixed(2);
  };

  // Pass/fail
  const getRemarks = (avg) => (avg >= 75 ? "Passed" : "Failed");

  // Save grades (simulated for demo)
  const handleSaveGrades = async () => {
    alert("✅ Grades saved successfully!");
  };

  // Generate AI Analysis
  const handleAIAnalyze = async () => {
    if (!subjectId) return alert("Please select a subject first!");
    setLoading(true);
    const result = await studentsAnalyzer(subjectId);
    setAiReport(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          🎓 Grades Management System
        </h1>

        {/* Subject Dropdown */}
        <div className="mb-6 flex gap-3 items-center">
          <label className="font-semibold text-lg">Select Subject:</label>
          <select
            className="border p-2 rounded-lg"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              fetchStudentsForSubject(e.target.value);
              setAiReport(null);
            }}
          >
            <option value="">-- Choose Subject --</option>
            {subjects.map((s, idx) => (
              <option key={idx} value={s.id || idx}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Grades Table */}
        {loading ? (
          <p className="text-gray-600 text-center py-8">Loading...</p>
        ) : grades.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border">
            <table className="min-w-full border-collapse text-center">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="p-3 border">Student</th>
                  <th className="p-3 border">Prelim</th>
                  <th className="p-3 border">Midterm</th>
                  <th className="p-3 border">Semifinal</th>
                  <th className="p-3 border">Final</th>
                  <th className="p-3 border">Average</th>
                  <th className="p-3 border">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((g, i) => {
                  const avg = calculateAverage(g);
                  const remarks = getRemarks(avg);
                  return (
                    <tr
                      key={i}
                      className={`${
                        remarks === "Failed" ? "bg-red-50" : "bg-green-50"
                      }`}
                    >
                      <td className="border p-2 font-semibold">
                        {g.students?.name}
                      </td>
                      {["prelim", "midterm", "semi_final", "finals"].map(
                        (term) => (
                          <td key={term} className="border p-2">
                            <input
                              type="number"
                              value={g[term]}
                              onChange={(e) =>
                                handleGradeChange(i, term, e.target.value)
                              }
                              className="border border-gray-300 rounded-lg p-1 w-20 text-center"
                            />
                          </td>
                        )
                      )}
                      <td className="border p-2">{avg}</td>
                      <td
                        className={`border p-2 font-bold ${
                          remarks === "Failed"
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {remarks}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-6 text-gray-500">
            No students found for this subject.
          </p>
        )}

        {/* Buttons */}
        {grades.length > 0 && (
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={handleSaveGrades}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
            >
              💾 Save Grades
            </button>
            <button
              onClick={handleAIAnalyze}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              🤖 Generate AI Analysis Report
            </button>
          </div>
        )}

        {/* AI Report PDF */}
        {aiReport && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">
              📊 AI Analysis Report
            </h2>
            <PDFViewer width="100%" height="600">
              <StudentReportDocument
                aiReport={aiReport}
                grades={grades}
                subjectName={
                  subjects.find((s) => s.id === subjectId)?.name || ""
                }
              />
            </PDFViewer>
          </div>
        )}
      </div>
    </div>
  );
}
