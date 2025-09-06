"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import router from "next/router";

const mockQuestions = [
  {
    id: 1,
    question: "지원동기 및 입사 후 포부를 기술해 주세요.",
    maxLength: 1000,
    required: true,
    category: "지원동기",
  },
  {
    id: 2,
    question:
      "프론트엔드 개발 관련 프로젝트 경험이나 성과를 구체적으로 기술해 주세요.",
    maxLength: 1000,
    required: true,
    category: "경험/역량",
  },
  {
    id: 3,
    question: "팀워크를 발휘한 경험과 그 결과를 구체적인 사례로 설명해 주세요.",
    maxLength: 800,
    required: true,
    category: "성격/장단점",
  },
  {
    id: 4,
    question: "새로운 기술을 학습하고 적용한 경험을 기술해 주세요.",
    maxLength: 800,
    required: false,
    category: "성장과정",
  },
];

// 추천 태그 데이터
const recommendedTags = {
  지원동기: [
    "열정",
    "성장",
    "도전",
    "혁신",
    "사용자경험",
    "기술발전",
    "팀워크",
    "책임감",
  ],
  "경험/역량": [
    "프로젝트",
    "개발",
    "리더십",
    "문제해결",
    "협업",
    "성과",
    "기술스택",
    "최적화",
  ],
  "성격/장단점": [
    "소통",
    "적극성",
    "끈기",
    "창의성",
    "분석력",
    "학습능력",
    "배려",
    "신뢰",
  ],
  성장과정: [
    "자기계발",
    "학습",
    "도전정신",
    "극복",
    "성취",
    "변화",
    "적응력",
    "목표지향",
  ],
};

function CoverLetterWriteContent() {
  const [jobId, setJobId] = useState(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    setJobId(searchParams.get("jobId"));
  }, []);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [aiAnswer, setAiAnswer] = useState({});
  const [tags, setTags] = useState({});
  const [newTag, setNewTag] = useState({});
  const [isAIMode, setIsAIMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showTagInput, setShowTagInput] = useState({});
  const [isCopied, setIsCopied] = useState(false);

  const mockSavedAnswers = [
    "저는 사용자 경험을 개선하는 프론트엔드 개발에 큰 관심을 가지고 있습니다. 특히 React를 활용한 모던 웹 개발에 흥미를 느끼며...",
    "사용자 중심의 서비스를 만드는 것이 저의 목표입니다. 네이버의 혁신적인 기술과 함께 성장하고 싶습니다...",
    "프론트엔드 기술을 통해 더 나은 사용자 경험을 제공하고, 팀과 함께 성장하는 개발자가 되고 싶습니다...",
  ];

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const addTag = (questionId, tag) => {
    if (tag.trim() && !tags[questionId]?.includes(tag.trim())) {
      setTags((prev) => ({
        ...prev,
        [questionId]: [...(prev[questionId] || []), tag.trim()],
      }));
      setNewTag((prev) => ({
        ...prev,
        [questionId]: "",
      }));
    }
  };

  const removeTag = (questionId, tagIndex) => {
    setTags((prev) => ({
      ...prev,
      [questionId]:
        prev[questionId]?.filter((_, index) => index !== tagIndex) || [],
    }));
  };

  const handleTagInputSubmit = (questionId) => {
    const tag = newTag[questionId];
    if (tag && tag.trim()) {
      addTag(questionId, tag);
      setShowTagInput((prev) => ({
        ...prev,
        [questionId]: false,
      }));
    }
  };

  const generateAIAnswer = async () => {
    setIsGenerating(true);
    // AI 답변 생성 시뮬레이션
    setTimeout(() => {
      const currentQuestionData = mockQuestions[currentQuestion];
      const aiGeneratedAnswer =
        "저는 기술을 통해 사람들의 삶을 편리하게 만들고, 사회에 긍정적인 변화를 주는 일에 큰 보람을 느낍니다. 귀사는 혁신적인 서비스를 통해 업계에서 확실한 경쟁력을 확보하고 있으며, 제가 가진 역량을 발휘하기에 가장 적합한 환경이라고 생각했습니다. 특히 사용자 중심의 개발 문화와 끊임없는 도전 정신에 깊이 공감하여 지원하게 되었습니다. 입사 후에는 프론트엔드와 백엔드 전반의 기술 역량을 발휘하여 서비스의 품질을 높이고, 팀과 함께 문제 해결 방안을 모색하는 데 기여하고자 합니다. 또한 빠르게 변화하는 IT 트렌드를 학습하고 업무에 적용하여, 회사가 새로운 도전에 나설 때 든든한 동반자가 되겠습니다. 궁극적으로는 개발자로서의 전문성을 확립함과 동시에 회사의 성장과 함께 발전하여 장기적으로 핵심 인재로 자리매김하는 것이 제 목표입니다.";
      setAiAnswer((prev) => ({
        ...prev,
        [currentQuestionData.id]: aiGeneratedAnswer,
      }));
      setIsGenerating(false);
    }, 2000);
  };

  const handleCopy = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // 2초 후 초기화
      });
    } else {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (err) {
        console.error("Fallback: Oops, unable to copy", err);
      }
      document.body.removeChild(textArea);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const currentQuestionData = mockQuestions[currentQuestion];
  const currentAnswer = answers[currentQuestionData.id] || "";
  const currentAiAnswer = aiAnswer[currentQuestionData.id] || "";
  const currentTags = tags[currentQuestionData.id] || [];
  const currentRecommendedTags =
    recommendedTags[currentQuestionData.category] || [];
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <a
            href="/cover-letter"
            className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
          >
            <div className="w-4 h-4 flex items-center justify-center mr-1">
              <i className="ri-arrow-left-line"></i>
            </div>
            자기소개서 목록으로 돌아가기
          </a>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold">자기소개서 작성</h1>
                <p className="text-blue-100 text-sm">
                  네이버 - 프론트엔드 개발자
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-100 mb-1">진행률</div>
                <div className="text-lg font-semibold">
                  {Math.round(progress)}%
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-blue-500 rounded-full h-2">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                  {currentQuestion + 1}/{mockQuestions.length}
                </span>
                <span className="text-sm text-gray-500">
                  {currentQuestionData.category}
                </span>
                {currentQuestionData.required && (
                  <span className="text-red-500 text-sm">필수</span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsAIMode(!isAIMode)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    isAIMode
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <div className="w-4 h-4 inline-flex items-center justify-center mr-1">
                    <i className="ri-robot-line"></i>
                  </div>
                  AI 도움
                </button>
                <button
                  onClick={() => setShowSuggestions(!showSuggestions)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <div className="w-4 h-4 inline-flex items-center justify-center mr-1">
                    <i className="ri-archive-line"></i>
                  </div>
                  기존 답변
                </button>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                {currentQuestionData.question}
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                최대 {currentQuestionData.maxLength}자 ({currentAnswer.length}/
                {currentQuestionData.maxLength})
              </p>
            </div>

            {isAIMode && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                <h3 className="text-sm font-medium text-purple-800 mb-2">
                  AI 맞춤 생성
                </h3>
                <p className="text-sm text-purple-700 mb-3">
                  기업 분석 결과를 바탕으로 맞춤형 답변을 생성합니다
                </p>
                <button
                  onClick={generateAIAnswer}
                  disabled={isGenerating}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
                >
                  {isGenerating ? (
                    <span className="flex items-center">
                      <div className="w-4 h-4 flex items-center justify-center mr-2">
                        <i className="ri-loader-4-line animate-spin"></i>
                      </div>
                      생성 중...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <div className="w-4 h-4 flex items-center justify-center mr-2">
                        <i className="ri-magic-line"></i>
                      </div>
                      AI 답변 생성
                    </span>
                  )}
                </button>
              </div>
            )}

            {showSuggestions && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <h3 className="text-sm font-medium text-gray-800 mb-3">
                  기존 답변 활용
                </h3>
                <div className="space-y-2">
                  {mockSavedAnswers.map((answer, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        handleAnswerChange(currentQuestionData.id, answer)
                      }
                      className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors text-sm"
                    >
                      {answer.substring(0, 100)}...
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Generated Answer Display */}
            {currentAiAnswer && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-4 relative">
                <h3 className="text-sm font-semibold text-indigo-800 mb-2">
                  AI 추천 답변
                </h3>
                <p className="text-sm text-gray-800 whitespace-pre-wrap">
                  {currentAiAnswer}
                </p>
                <button
                  onClick={() => handleCopy(currentAiAnswer)}
                  className="absolute top-4 right-4 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg text-xs transition-colors flex items-center"
                >
                  {isCopied ? (
                    <>
                      <i className="ri-check-line mr-1"></i>
                      <span>복사 완료!</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-file-copy-line mr-1"></i>
                      <span>복사하기</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="mb-6">
              <textarea
                value={currentAnswer}
                onChange={(e) =>
                  handleAnswerChange(currentQuestionData.id, e.target.value)
                }
                placeholder="답변을 입력해주세요..."
                className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                maxLength={currentQuestionData.maxLength}
              />
            </div>

            {/* 태그 관리 섹션 */}
            <div className="mb-6 bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-800">
                  키워드 태그
                </h3>
                <button
                  onClick={() =>
                    setShowTagInput((prev) => ({
                      ...prev,
                      [currentQuestionData.id]: !prev[currentQuestionData.id],
                    }))
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors whitespace-nowrap"
                >
                  <div className="w-4 h-4 inline-flex items-center justify-center mr-1">
                    <i className="ri-add-line"></i>
                  </div>
                  태그 추가
                </button>
              </div>

              {/* 추천 태그 */}
              {currentRecommendedTags.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-2">
                    추천 키워드 (클릭하여 추가)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentRecommendedTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => addTag(currentQuestionData.id, tag)}
                        disabled={currentTags.includes(tag)}
                        className={`px-2 py-1 rounded-full text-xs transition-colors whitespace-nowrap ${
                          currentTags.includes(tag)
                            ? "bg-blue-100 text-blue-600 cursor-not-allowed"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 태그 직접 입력 */}
              {showTagInput[currentQuestionData.id] && (
                <div className="mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTag[currentQuestionData.id] || ""}
                      onChange={(e) =>
                        setNewTag((prev) => ({
                          ...prev,
                          [currentQuestionData.id]: e.target.value,
                        }))
                      }
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleTagInputSubmit(currentQuestionData.id);
                        }
                      }}
                      placeholder="새 태그를 입력하세요"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                    <button
                      onClick={() =>
                        handleTagInputSubmit(currentQuestionData.id)
                      }
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
                    >
                      추가
                    </button>
                    <button
                      onClick={() =>
                        setShowTagInput((prev) => ({
                          ...prev,
                          [currentQuestionData.id]: false,
                        }))
                      }
                      className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
                    >
                      취소
                    </button>
                  </div>
                </div>
              )}

              {/* 현재 태그 목록 */}
              {currentTags.length > 0 && (
                <div>
                  <div className="text-xs text-gray-500 mb-2">현재 태그</div>
                  <div className="flex flex-wrap gap-2">
                    {currentTags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs flex items-center"
                      >
                        #{tag}
                        <button
                          onClick={() =>
                            removeTag(currentQuestionData.id, index)
                          }
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          <div className="w-3 h-3 flex items-center justify-center">
                            <i className="ri-close-line text-xs"></i>
                          </div>
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center mr-2">
                  <i className="ri-arrow-left-line"></i>
                </div>
                이전 문항
              </button>

              <div className="flex space-x-3">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap">
                  임시저장
                </button>
                {currentQuestion < mockQuestions.length - 1 ? (
                  <button
                    onClick={nextQuestion}
                    className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap"
                  >
                    다음 문항
                    <div className="w-4 h-4 flex items-center justify-center ml-2">
                      <i className="ri-arrow-right-line"></i>
                    </div>
                  </button>
                ) : (
                  <Link
                    href="/feedback"
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors whitespace-nowrap"
                  >
                    작성 완료
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CoverLetterWritePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CoverLetterWriteContent />
    </Suspense>
  );
}
