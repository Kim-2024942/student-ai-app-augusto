import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-200 via-blue-100 to-white p-10">
      <img
        src="/pic1.jpg"
        alt="Profile"
        className="w-40 h-40 rounded-full shadow-lg border-4 border-indigo-500"
      />

      <h1 className="text-4xl font-extrabold mt-6 text-indigo-800 drop-shadow-sm">
        Kim Augusto
      </h1>

      <p className="mt-4 text-gray-700 max-w-2xl text-center text-lg leading-relaxed">
        I'm an IT student passionate about <span className="font-semibold text-indigo-700">web development</span> 
        and <span className="font-semibold text-indigo-700">AI integration</span>. 
        My goal is to build intelligent, user-friendly systems that connect technology with people.
      </p>

      <div className="flex gap-6 mt-10">
        <button
          onClick={() => navigate("/students")}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:scale-105 transition-all duration-200"
        >
          👩‍🎓 View Students
        </button>

        <button
          onClick={() => navigate("/subjects")}
          className="bg-green-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-green-700 hover:scale-105 transition-all duration-200"
        >
          📘 View Subjects
        </button>

        <button
          onClick={() => navigate("/grades")}
          className="bg-purple-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-purple-700 hover:scale-105 transition-all duration-200"
        >
          🧮 View Grades
        </button>
      </div>
    </div>
  );
}
