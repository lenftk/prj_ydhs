import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  const body = await req.json();
  const { subject, activity, question, evidence, problemSolving, competencies } = body;

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
      당신은 대한민국 특수목적고등학교의 노련한 과목 담당 교사입니다. 
      입력된 정보를 바탕으로 생활기록부 '교과세부능력 및 특기사항(세특)'을 작성하세요.

      [작성 가이드라인 - 필독]
      1. 관점: 학생 자신의 관점이 아니라, 교사가 학생을 1년간 관찰한 기록임을 명심할 것. (예: '~를 깨달음' -> '~를 깨닫는 과정을 보여줌', '~를 향상시킴' -> '~역량이 돋보임')
      2. 금지어: '깊은 호기심', '독특한', '중요한 발판', '기대됨' 같은 추상적이고 감성적인 수식어는 배제할 것.
      3. 전문 용어: 교과 개념과 학술적 용어를 밀도 있게 사용할 것.
      4. 문체: 반드시 '~함', '~함에 따라 ~력을 보여줌', '~로 판단됨'으로 끝나는 개조식과 서술식의 중간 형태를 유지할 것.
      5. 구조: 
         - (동기) 수업 중 발생한 의문을 구체적으로 명시.
         - (과정) '${evidence}'를 단순히 읽었다고 하지 말고, 이를 활용해 '어떤 수치나 이론'을 구체적으로 분석했는지 서술.
         - (해결) '${problemSolving}'에서 겪은 기술적/개념적 난관을 전문적으로 묘사하고 이를 극복한 논리적 근거를 제시.
      6. 직업 언급 절대 금지: 직업 이름 대신 해당 전공에 필요한 핵심 역량(예: 열역학적 분석력, 데이터 해석 능력 등)으로 치환할 것.

      [입력 정보]
      - 과목: ${subject}
      - 주제: ${activity}
      - 동기: ${question}
      - 근거자료: ${evidence}
      - 시행착오 및 극복: ${problemSolving}
      - 강조역량: ${competencies.join(", ")}

      [작성 예시 스타일 - 참고용]
      '물의 삼중점'을 주제로 한 탐구에서 ${evidence}에 제시된 상평형 그림을 바탕으로 온도와 압력의 상관관계를 열역학적 관점에서 분석함. 시뮬레이션 중 변인 통제의 난관을 ~한 논리적 추론으로 해결하며 학문적 진정성을 보임.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return NextResponse.json({ text: response.text() });
}