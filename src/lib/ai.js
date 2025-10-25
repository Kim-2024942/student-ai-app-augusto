import supabase from "./supabase";

// You can replace this with a real Gemini or OpenAI call later
// For now, it uses Supabase data and simple logic to generate a report.
export async function studentsAnalyzer(subjectId) {
  try {
    // Fetch grades and student names from Supabase
    const { data, error } = await supabase
      .from("grades")
      .select("*, students(name)")
      .eq("subject_id", subjectId);

    if (error) throw error;

    if (!data || data.length === 0) {
      return {
        analysis: "No grades available for this subject.",
        passedStudents: [],
        failedStudents: [],
      };
    }

    // Separate passed and failed students
    const passed = [];
    const failed = [];

    data.forEach((g) => {
      const avg =
        (Number(g.prelim || 0) +
          Number(g.midterm || 0) +
          Number(g.semi_final || 0) +
          Number(g.finals || 0)) /
        4;
      if (avg >= 75) passed.push(g.students?.name || "Unknown");
      else failed.push(g.students?.name || "Unknown");
    });

    // Compute class stats
    const allAverages = data.map(
      (g) =>
        (Number(g.prelim || 0) +
          Number(g.midterm || 0) +
          Number(g.semi_final || 0) +
          Number(g.finals || 0)) /
        4
    );
    const classAverage =
      allAverages.reduce((a, b) => a + b, 0) / allAverages.length;

    // AI-style analysis generation (you can replace this with Gemini/OpenAI later)
    const analysis = `
Based on the data from Supabase, the class has an average grade of ${classAverage.toFixed(
      2
    )}. 
A total of ${passed.length} students passed and ${failed.length} students failed. 
Students generally performed ${
      classAverage >= 85
        ? "very well, showing consistent academic excellence."
        : classAverage >= 75
        ? "fairly, with room for improvement especially in finals."
        : "below expectations, indicating the need for academic support."
    } 
It is recommended to review topics that caused difficulties and provide remediation for struggling students.
    `.trim();

    return {
      analysis,
      passedStudents: passed,
      failedStudents: failed,
    };
  } catch (err) {
    console.error("AI Analyzer error:", err.message);
    return {
      analysis: "Error generating analysis.",
      passedStudents: [],
      failedStudents: [],
    };
  }
}
