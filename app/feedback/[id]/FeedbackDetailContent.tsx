"use client";

import Link from "next/link";

const mockFeedbackDetail = {
  id: 1,
  company: "네이버",
  position: "프론트엔드 개발자",
  submittedDate: "2025-09-07",
  overallScore: 85,
  scores: {
    grammar: 90,
    logic: 85,
    fit: 80,
    impact: 85,
  },
  questions: [
    {
      id: 1,
      question: "지원동기 및 입사 후 포부를 기술해 주세요.",
      answer:
        "저는 사용자 경험을 개선하는 프론트엔드 개발에 큰 관심을 가지고 있습니다. 특히 React를 활용한 모던 웹 개발에 흥미를 느끼며, 사용자 중심의 인터페이스를 만드는 것이 저의 목표입니다. 네이버는 국내 최고의 IT 기업으로서 혁신적인 기술과 서비스를 통해 사용자들에게 편의를 제공하고 있습니다.",
      score: 82,
      feedback: [
        {
          type: "positive",
          title: "구체적인 기술 스택 언급",
          content:
            "React와 같은 구체적인 기술을 언급하여 전문성을 어필했습니다.",
        },
        {
          type: "improvement",
          title: "기업 가치와의 연결성 부족",
          content:
            "네이버의 구체적인 사업 영역이나 기술에 대한 언급이 더 필요합니다.",
        },
        {
          type: "suggestion",
          title: "STAR 기법 활용 권장",
          content:
            "구체적인 상황, 과제, 행동, 결과를 포함한 스토리텔링을 추가해보세요.",
        },
      ],
    },
    {
      id: 2,
      question:
        "프론트엔드 개발 관련 프로젝트 경험이나 성과를 구체적으로 기술해 주세요.",
      answer:
        "대학교 캡스톤 프로젝트에서 팀장을 맡아 5명의 팀원과 함께 실시간 채팅 웹 애플리케이션을 개발했습니다. React와 Socket.io를 활용하여 실시간 소통이 가능한 플랫폼을 구축했으며, 사용자 피드백을 반영하여 UI/UX를 3차례 개선했습니다. 최종적으로 학과 내 우수 프로젝트로 선정되었습니다.",
      score: 88,
      feedback: [
        {
          type: "positive",
          title: "구체적인 수치와 결과 제시",
          content:
            "팀원 수, 개선 횟수, 최종 성과 등 구체적인 정보를 잘 포함했습니다.",
        },
        {
          type: "positive",
          title: "기술 스택과 역할 명시",
          content: "사용한 기술과 팀장으로서의 역할을 명확히 제시했습니다.",
        },
        {
          type: "improvement",
          title: "정량적 성과 보완",
          content:
            "사용자 수, 성능 개선 지표 등 더 구체적인 수치가 있으면 좋겠습니다.",
        },
      ],
    },
  ],
  overallFeedback: {
    strengths: [
      "기술적 역량과 경험을 구체적으로 제시",
      "팀워크와 리더십 경험 어필",
      "사용자 중심 사고방식 표현",
    ],
    improvements: [
      "기업 특화 내용 보강 필요",
      "정량적 성과 지표 추가",
      "차별화된 경험이나 강점 부각",
    ],
    recommendations: [
      "네이버의 구체적인 서비스나 기술에 대한 관심 표현",
      "개발자로서의 장기적인 비전 제시",
      "협업 경험에서의 구체적인 기여도 명시",
    ],
  },
};

export default function FeedbackDetailContent({
  params,
}: {
  params: { id: string };
}) {
  const feedback = mockFeedbackDetail;

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100";
    if (score >= 70) return "text-blue-600 bg-blue-100";
    if (score >= 50) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getFeedbackIcon = (type: string) => {
    switch (type) {
      case "positive":
        return "ri-thumb-up-line text-green-500";
      case "improvement":
        return "ri-error-warning-line text-yellow-500";
      case "suggestion":
        return "ri-lightbulb-line text-blue-500";
      default:
        return "ri-information-line text-gray-500";
    }
  };

  const getFeedbackBg = (type: string) => {
    switch (type) {
      case "positive":
        return "bg-green-50 border-green-200";
      case "improvement":
        return "bg-yellow-50 border-yellow-200";
      case "suggestion":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className="flex items-center space-x-2 text-xl font-bold text-gray-900"
            >
              <img
                src="/img/logo2.png"
                alt="자소서 도우미 로고"
                className="h-12 w-12"
              />
              <span className="text-4xl font-bold">
                <span className="text-[#0A1A3F]">ess</span>
                <span className="text-blue-500">ily</span>
              </span>{" "}
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/jobs"
                className="text-gray-700 hover:text-blue-600 text-xl"
              >
                채용공고
              </Link>
              <Link
                href="/cover-letter"
                className="text-gray-700 hover:text-blue-600 text-xl"
              >
                자기소개서
              </Link>
              <Link
                href="/feedback"
                className="text-blue-600 font-medium text-xl"
              >
                피드백
              </Link>
              <Link
                href="/profile"
                className="text-gray-700 hover:text-blue-600 text-xl"
              >
                내 정보
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            href="/feedback"
            className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
          >
            <div className="w-4 h-4 flex items-center justify-center mr-1">
              <i className="ri-arrow-left-line"></i>
            </div>
            피드백 목록으로 돌아가기
          </Link>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">상세 피드백 분석</h1>
                <p className="text-blue-100">
                  {feedback.company} - {feedback.position}
                </p>
                <p className="text-blue-200 text-sm">
                  제출일: {feedback.submittedDate}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {[
                {
                  key: "grammar",
                  label: "맞춤법/문법",
                  score: feedback.scores.grammar,
                },
                {
                  key: "logic",
                  label: "논리 흐름",
                  score: feedback.scores.logic,
                },
                {
                  key: "fit",
                  label: "기업 적합도",
                  score: feedback.scores.fit,
                },
                {
                  key: "impact",
                  label: "임팩트",
                  score: feedback.scores.impact,
                },
              ].map((item) => (
                <div key={item.key} className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 relative">
                    <svg
                      className="w-20 h-20 transform -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#3b82f6"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${
                          2 * Math.PI * 40 * (1 - item.score / 100)
                        }`}
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-900">
                        {item.score}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-medium text-gray-900">{item.label}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {feedback.questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    문항 {index + 1}
                  </h2>
                </div>
                <p className="text-gray-700 mt-2">{question.question}</p>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    작성한 답변
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 leading-relaxed">
                      {question.answer}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">
                    상세 피드백
                  </h3>
                  <div className="space-y-4">
                    {question.feedback.map((fb, fbIndex) => (
                      <div
                        key={fbIndex}
                        className={`p-4 rounded-lg border ${getFeedbackBg(
                          fb.type
                        )}`}
                      >
                        <div className="flex items-start">
                          <div className="w-6 h-6 flex items-center justify-center mr-3 mt-0.5">
                            <i className={getFeedbackIcon(fb.type)}></i>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">
                              {fb.title}
                            </h4>
                            <p className="text-gray-700 text-sm">
                              {fb.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="bg-white rounded-lg border border-gray-200 mt-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">종합 분석</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-thumb-up-line text-green-500"></i>
                  </div>
                  강점
                </h3>
                <ul className="space-y-2">
                  {feedback.overallFeedback.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-4 h-4 flex items-center justify-center mt-0.5 mr-2">
                        <i className="ri-check-line text-green-600 text-sm"></i>
                      </div>
                      <span className="text-gray-700 text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-error-warning-line text-yellow-500"></i>
                  </div>
                  개선점
                </h3>
                <ul className="space-y-2">
                  {feedback.overallFeedback.improvements.map(
                    (improvement, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-4 h-4 flex items-center justify-center mt-0.5 mr-2">
                          <i className="ri-arrow-right-circle-line text-yellow-600 text-sm"></i>
                        </div>
                        <span className="text-gray-700 text-sm">
                          {improvement}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-lightbulb-line text-blue-500"></i>
                  </div>
                  추천사항
                </h3>
                <ul className="space-y-2">
                  {feedback.overallFeedback.recommendations.map(
                    (recommendation, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-4 h-4 flex items-center justify-center mt-0.5 mr-2">
                          <i className="ri-star-line text-blue-600 text-sm"></i>
                        </div>
                        <span className="text-gray-700 text-sm">
                          {recommendation}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div> */}

        <div className="flex justify-center mt-8">
          <Link
            href="/cover-letter/write"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
          >
            피드백 반영해서 새로 작성하기
          </Link>
        </div>
      </div>
    </div>
  );
}
