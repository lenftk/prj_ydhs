"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    subject: "", activity: "", question: "", evidence: "", problemSolving: "", competencies: [] as string[]
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("서버 에러 내용:", errorText);
        alert("서버 에러 발생! 터미널이나 콘솔을 확인하세요.");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setResult(data.text);
    } catch (error) {
      console.error("네트워크 에러:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 className="text-3xl font-extrabold mb-2 text-blue-600 text-center">AI 생기부 마스터</h1>
        <p className="text-gray-500 text-center mb-8 text-sm">학생부 종합 전형을 위한 고퀄리티 세특 초안 생성기</p>

        <div className="space-y-5">
          <div>
            <label className="block font-bold text-gray-700 mb-1">과목명</label>
            <input className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-blue-400 outline-none transition" placeholder="예: 화학 I, 생명과학 II" onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">학습 계기 (질문)</label>
            <textarea className="w-full border-2 border-gray-100 p-3 rounded-xl h-24 focus:border-blue-400 outline-none transition" placeholder="수업 중 어떤 궁금증이 생겨 탐구를 시작했나요?" onChange={(e) => setFormData({ ...formData, question: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">객관적 근거 (책, 논문, 기사)</label>
            <input className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-blue-400 outline-none transition" placeholder="참고한 매체 제목을 적어주세요 (신뢰도 향상)" onChange={(e) => setFormData({ ...formData, evidence: e.target.value })} />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">문제 해결 과정 (진정성/실험)</label>
            <textarea className="w-full border-2 border-gray-100 p-3 rounded-xl h-24 focus:border-blue-400 outline-none transition" placeholder="실험 중 겪은 시행착오나 오류를 어떻게 극복했나요?" onChange={(e) => setFormData({ ...formData, problemSolving: e.target.value })} />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-300 transition shadow-md"
          >
            {loading ? "AI가 문장을 다듬고 있습니다..." : "고퀄리티 생기부 생성하기"}
          </button>
        </div>

        {result && (
          <div className="mt-10 p-6 bg-blue-50 border-2 border-blue-100 rounded-2xl relative">
            <h2 className="font-bold text-blue-800 mb-3 flex items-center">
              <span className="mr-2"></span> 생성된 생기부 초안
            </h2>
            <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">{result}</p>
            <div className="mt-6 pt-4 border-t border-blue-200 text-center">
              <p className="text-xs text-blue-400 mb-2">ADVERTISEMENT</p>

              <div className="w-full h-20 bg-gray-200 flex items-center justify-center text-gray-400 text-xs rounded">
                광고 승인 후 여기에 코드를 넣으세요
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}