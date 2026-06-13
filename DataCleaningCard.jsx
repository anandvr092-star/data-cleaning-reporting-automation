import { useState } from "react";

const features = [
  { icon: "🐍", text: "Use Python, Excel, or Power BI for automation" },
  { icon: "🧹", text: "Handle missing values, duplicates, and inconsistent data" },
  { icon: "📊", text: "Generate automated reports and visual summaries" },
];

export default function DataCleaningCard() {
  const [checked, setChecked] = useState({});

  const toggle = (i) => setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  const allDone = features.every((_, i) => checked[i]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-8 border border-gray-100">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Data Cleaning & Reporting Automation
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Automate data cleaning and reporting workflows.
        </p>

        {/* Key Features */}
        <div className="mb-6">
          <p className="text-sm font-semibold mb-3" style={{ color: "#14b8a6" }}>
            Key Features:
          </p>
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li
                key={i}
                onClick={() => toggle(i)}
                className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  checked[i]
                    ? "bg-teal-50 border border-teal-200"
                    : "bg-gray-50 border border-transparent hover:border-gray-200"
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center border-2 transition-all duration-200 ${
                    checked[i]
                      ? "border-teal-500 bg-teal-500"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {checked[i] && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{f.icon}</span>
                  <span className={`text-sm ${checked[i] ? "text-teal-700 line-through" : "text-gray-700"}`}>
                    {f.text}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Expected Outcome */}
        <div className="rounded-xl p-4 mb-6 border-2" style={{ background: "#fffbeb", borderColor: "#f59e0b" }}>
          <p className="text-sm font-bold mb-2" style={{ color: "#f59e0b" }}>
            🎯 Expected Outcome:
          </p>
          <p className="text-sm font-medium text-gray-800">
            Understand data preprocessing, automation, and reporting efficiency.
          </p>
          <ul className="mt-3 space-y-1">
            {[
              "Clean & validated datasets ready for analysis",
              "Automated pipelines reducing manual effort",
              "Scheduled reports with visual dashboards",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                <span style={{ color: "#f59e0b" }}>✦</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Progress</span>
            <span>{Object.values(checked).filter(Boolean).length} / {features.length}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${(Object.values(checked).filter(Boolean).length / features.length) * 100}%`,
                background: "linear-gradient(to right, #14b8a6, #06b6d4)",
              }}
            />
          </div>
          {allDone && (
            <p className="text-center text-teal-600 font-semibold text-sm mt-3 animate-bounce">
              🎉 All features covered!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
