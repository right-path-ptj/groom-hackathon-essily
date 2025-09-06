"use client";

import { useState } from "react";
import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const mockFeedbacks = [
  {
    id: 1,
    company: "네이버",
    position: "프론트엔드 개발자",
    submittedDate: "2025-09-07",
    status: "완료",
    overallScore: 85,
    scores: {
      grammar: 90,
      logic: 85,
      fit: 80,
      impact: 85,
    },
    feedbackCount: 12,
    improvementPoints: [
      "구체적인 수치 제시",
      "STAR 기법 활용",
      "기업 가치 연결",
    ],
  },
  {
    id: 2,
    company: "카카오",
    position: "백엔드 개발자",
    submittedDate: "2024-01-18",
    status: "분석중",
    overallScore: 0,
    scores: {
      grammar: 0,
      logic: 0,
      fit: 0,
      impact: 0,
    },
    feedbackCount: 0,
    improvementPoints: [],
  },
  {
    id: 3,
    company: "토스",
    position: "풀스택 개발자",
    submittedDate: "2024-01-15",
    status: "완료",
    overallScore: 78,
    scores: {
      grammar: 95,
      logic: 75,
      fit: 70,
      impact: 85,
    },
    feedbackCount: 8,
    improvementPoints: ["경험 구체화", "결과 중심 서술", "역량 강조"],
  },
];

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState(mockFeedbacks);
  const [activeTab, setActiveTab] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "완료":
        return "text-green-600 bg-green-100";
      case "분석중":
        return "text-blue-600 bg-blue-100";
      case "대기중":
        return "text-yellow-600 bg-yellow-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-blue-600";
    if (score >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const filteredFeedbacks = feedbacks.filter((feedback) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return feedback.status === "완료";
    if (activeTab === "analyzing") return feedback.status === "분석중";
    return true;
  });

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            자기소개서 피드백
          </h1>
          <p className="text-gray-600">
            AI가 분석한 자기소개서 피드백을 확인하고 개선점을 파악하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-file-text-line text-2xl text-blue-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {feedbacks.length}
                </p>
                <p className="text-sm text-gray-500">총 제출</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-check-line text-2xl text-green-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {feedbacks.filter((f) => f.status === "완료").length}
                </p>
                <p className="text-sm text-gray-500">분석 완료</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-2xl text-yellow-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {feedbacks.filter((f) => f.status === "분석중").length}
                </p>
                <p className="text-sm text-gray-500">분석 중</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: "all", label: "전체", count: feedbacks.length },
                {
                  key: "completed",
                  label: "완료",
                  count: feedbacks.filter((f) => f.status === "완료").length,
                },
                {
                  key: "analyzing",
                  label: "분석중",
                  count: feedbacks.filter((f) => f.status === "분석중").length,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.key
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {filteredFeedbacks.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                  <i className="ri-feedback-line text-2xl text-gray-400"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  피드백이 없습니다
                </h3>
                <p className="text-gray-500 mb-4">
                  자기소개서를 제출하고 전문가 피드백을 받아보세요
                </p>
                <Link
                  href="/cover-letter"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  자기소개서 작성하기
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredFeedbacks.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="border border-gray-200 rounded-lg p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {feedback.company} - {feedback.position}
                        </h3>
                        <p className="text-sm text-gray-500">
                          제출일: {feedback.submittedDate}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            feedback.status
                          )}`}
                        >
                          {feedback.status}
                        </span>
                        {feedback.status === "완료" && (
                          <div className="text-right">
                            <div
                              className={`text-2xl font-bold ${getScoreColor(
                                feedback.overallScore
                              )}`}
                            ></div>
                          </div>
                        )}
                      </div>
                    </div>

                    {feedback.status === "완료" ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">
                            상세 점수
                          </h4>
                          <div className="space-y-3">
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
                              <div
                                key={item.key}
                                className="flex items-center justify-between"
                              >
                                <span className="text-sm text-gray-600">
                                  {item.label}
                                </span>
                                <div className="flex items-center space-x-2">
                                  <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div
                                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                      style={{ width: `${item.score}%` }}
                                    ></div>
                                  </div>
                                  <span
                                    className={`text-sm font-medium ${getScoreColor(
                                      item.score
                                    )}`}
                                  >
                                    {item.score}점
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">
                            주요 개선점
                          </h4>
                          <div className="space-y-2">
                            {feedback.improvementPoints.map((point, index) => (
                              <div key={index} className="flex items-start">
                                <div className="w-5 h-5 flex items-center justify-center mt-0.5 mr-3">
                                  <i className="ri-lightbulb-line text-yellow-500"></i>
                                </div>
                                <span className="text-sm text-gray-700">
                                  {point}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4">
                            <span className="text-sm text-gray-500">
                              총 {feedback.feedbackCount}개의 상세 피드백
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center py-8">
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                            <i className="ri-loader-4-line text-2xl text-blue-600 animate-spin"></i>
                          </div>
                          <p className="text-gray-600">
                            AI가 자기소개서를 분석하고 있습니다...
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            보통 2-3분 정도 소요됩니다
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
                      {feedback.status === "완료" ? (
                        <Link
                          href={`/feedback/${feedback.id}`}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                        >
                          상세 피드백 보기
                        </Link>
                      ) : (
                        <button className="bg-gray-100 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed whitespace-nowrap">
                          분석 완료 후 확인 가능
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
