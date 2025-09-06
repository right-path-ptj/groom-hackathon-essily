"use client";

import { useState } from "react";
import Link from "next/link";

const mockCoverLetters = [
  {
    id: 1,
    company: "네이버",
    position: "프론트엔드 개발자",
    status: "작성중",
    progress: 60,
    lastModified: "2024-01-20",
    questions: 4,
    completed: 2,
  },
  {
    id: 2,
    company: "카카오",
    position: "백엔드 개발자",
    status: "완료",
    progress: 100,
    lastModified: "2024-01-18",
    questions: 3,
    completed: 3,
  },
  {
    id: 3,
    company: "토스",
    position: "풀스택 개발자",
    status: "임시저장",
    progress: 25,
    lastModified: "2024-01-15",
    questions: 4,
    completed: 1,
  },
];

export default function CoverLetterPage() {
  const [coverLetters, setCoverLetters] = useState(mockCoverLetters);
  const [activeTab, setActiveTab] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "완료":
        return "text-green-600 bg-green-100";
      case "작성중":
        return "text-blue-600 bg-blue-100";
      case "임시저장":
        return "text-yellow-600 bg-yellow-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const filteredLetters = coverLetters.filter((letter) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return letter.status === "완료";
    if (activeTab === "inProgress") return letter.status === "작성중";
    if (activeTab === "draft") return letter.status === "임시저장";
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
                className="text-blue-600 font-medium text-xl"
              >
                자기소개서
              </Link>
              <Link
                href="/feedback"
                className="text-gray-700 hover:text-blue-600 text-xl"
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
            자기소개서 관리
          </h1>
          <p className="text-gray-600">
            AI 도움을 받아 맞춤형 자기소개서를 작성하고 관리하세요
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/cover-letter/write"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center transition-colors"
            >
              <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center">
                <i className="ri-add-line text-2xl"></i>
              </div>
              <h3 className="font-semibold mb-1">새 자기소개서 작성</h3>
              <p className="text-sm text-blue-100">
                AI가 도와주는 맞춤형 자소서
              </p>
            </Link>

            <Link
              href="/archive"
              className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-700 p-4 rounded-lg text-center transition-colors border border-purple-200"
            >
              <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center">
                <i className="ri-archive-line text-2xl"></i>
              </div>
              <h3 className="font-semibold mb-1">아카이브 활용</h3>
              <p className="text-sm text-purple-600">기존 답변 재활용하기</p>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: "all", label: "전체", count: coverLetters.length },
                {
                  key: "completed",
                  label: "완료",
                  count: coverLetters.filter((l) => l.status === "완료").length,
                },
                {
                  key: "inProgress",
                  label: "작성중",
                  count: coverLetters.filter((l) => l.status === "작성중")
                    .length,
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
            {filteredLetters.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                  <i className="ri-file-text-line text-2xl text-gray-400"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  자기소개서가 없습니다
                </h3>
                <p className="text-gray-500 mb-4">
                  새 자기소개서를 작성해보세요
                </p>
                <Link
                  href="/cover-letter/write"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  자기소개서 작성하기
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLetters.map((letter) => (
                  <div
                    key={letter.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {letter.company}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {letter.position}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          letter.status
                        )}`}
                      >
                        {letter.status}
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                        <span>진행률</span>
                        <span>{letter.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${letter.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>
                        문항 {letter.completed}/{letter.questions}
                      </span>
                      <span>수정일: {letter.lastModified}</span>
                    </div>

                    <div className="flex space-x-2">
                      <Link
                        href={`/cover-letter/write/${letter.id}`}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm text-center transition-colors whitespace-nowrap"
                      >
                        {letter.status === "완료" ? "수정하기" : "계속 작성"}
                      </Link>
                      <button className="px-3 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-sm transition-colors whitespace-nowrap">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <i className="ri-more-2-line"></i>
                        </div>
                      </button>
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
