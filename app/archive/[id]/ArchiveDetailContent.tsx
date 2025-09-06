"use client";

import { useState } from "react";
import Link from "next/link";

const mockArchiveDetail = {
  id: 1,
  category: "지원동기",
  question: "지원동기 및 입사 후 포부를 기술해 주세요.",
  answer:
    "저는 사용자 경험을 개선하는 프론트엔드 개발에 큰 관심을 가지고 있습니다. 특히 React를 활용한 모던 웹 개발에 흥미를 느끼며, 사용자 중심의 인터페이스를 만드는 것이 저의 목표입니다.\n\n대학교 재학 중 진행한 여러 프로젝트를 통해 사용자의 니즈를 파악하고 이를 기술로 구현하는 과정에서 큰 보람을 느꼈습니다. 특히 캡스톤 프로젝트에서 팀장을 맡아 실시간 채팅 웹 애플리케이션을 개발하면서, 사용자 피드백을 적극 반영하여 UI/UX를 개선한 경험이 있습니다. 이 과정에서 기술적 구현뿐만 아니라 사용자 관점에서 생각하는 것의 중요성을 깨달았습니다.\n\n네이버는 국내 최고의 IT 기업으로서 혁신적인 기술과 서비스를 통해 사용자들에게 편의를 제공하고 있습니다. 특히 네이버의 다양한 서비스들이 사용자 중심으로 설계되어 있다는 점에서 큰 감명을 받았습니다. 저는 네이버에서 프론트엔드 개발자로서 사용자들이 더욱 편리하고 직관적으로 서비스를 이용할 수 있도록 기여하고 싶습니다.\n\n입사 후에는 먼저 팀에 빠르게 적응하여 기존 코드베이스를 이해하고, 점진적으로 기여도를 높여나가고 싶습니다. 동시에 최신 기술 트렌드를 꾸준히 학습하며 팀의 기술적 성장에도 기여하고 싶습니다. 장기적으로는 사용자 경험 개선에 실질적으로 기여하는 개발자가 되어, 네이버의 서비스 발전에 도움이 되고 싶습니다.",
  companies: ["네이버", "카카오", "라인"],
  tags: ["프론트엔드", "React", "사용자경험", "팀장", "웹개발"],
  createdDate: "2024-01-15",
  lastUsed: "2024-01-20",
  useCount: 3,
  rating: 4.5,
  versions: [
    {
      version: 1,
      date: "2024-01-15",
      company: "네이버",
      changes: "최초 작성",
    },
    {
      version: 2,
      date: "2024-01-18",
      company: "카카오",
      changes: "기업별 맞춤 내용 수정, 구체적인 경험 추가",
    },
    {
      version: 3,
      date: "2024-01-20",
      company: "라인",
      changes: "입사 후 포부 부분 강화, 기술 스택 언급 추가",
    },
  ],
  relatedAnswers: [
    {
      id: 2,
      question: "프로젝트 경험이나 성과를 구체적으로 기술해 주세요.",
      similarity: 85,
      category: "경험/역량",
    },
    {
      id: 5,
      question: "입사 후 달성하고 싶은 목표를 말씀해 주세요.",
      similarity: 75,
      category: "입사후포부",
    },
  ],
  analytics: {
    wordCount: 456,
    sentenceCount: 18,
    avgSentenceLength: 25.3,
    keywords: [
      { word: "사용자", count: 8 },
      { word: "개발", count: 6 },
      { word: "기술", count: 5 },
      { word: "경험", count: 4 },
      { word: "서비스", count: 4 },
    ],
  },
};

export default function ArchiveDetailContent({
  params,
}: {
  params: { id: string };
}) {
  const [activeTab, setActiveTab] = useState("content");
  const archive = mockArchiveDetail;

  const getRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="ri-star-fill text-yellow-400"></i>);
    }

    if (hasHalfStar) {
      stars.push(
        <i key="half" className="ri-star-half-fill text-yellow-400"></i>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <i key={`empty-${i}`} className="ri-star-line text-gray-300"></i>
      );
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-gray-900">
              자소서 도우미
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/jobs" className="text-gray-700 hover:text-blue-600">
                채용공고
              </Link>
              <Link
                href="/cover-letter"
                className="text-gray-700 hover:text-blue-600"
              >
                자기소개서
              </Link>
              <Link
                href="/feedback"
                className="text-gray-700 hover:text-blue-600"
              >
                피드백
              </Link>
              <Link href="/archive" className="text-blue-600 font-medium">
                아카이브
              </Link>
              <Link
                href="/profile"
                className="text-gray-700 hover:text-blue-600"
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
            href="/archive"
            className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
          >
            <div className="w-4 h-4 flex items-center justify-center mr-1">
              <i className="ri-arrow-left-line"></i>
            </div>
            아카이브 목록으로 돌아가기
          </Link>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="bg-white/20 text-white text-sm font-medium px-3 py-1 rounded-full">
                    {archive.category}
                  </span>
                </div>
                <h1 className="text-2xl font-bold mb-2">{archive.question}</h1>
                <div className="flex items-center space-x-4 text-blue-200 text-sm">
                  <span>작성일: {archive.createdDate}</span>
                  <span>최근 사용: {archive.lastUsed}</span>
                  <span>사용 횟수: {archive.useCount}회</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold mb-1">
                  {archive.analytics.wordCount}
                </div>
                <div className="text-blue-200 text-sm">글자 수</div>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {[
                { key: "content", label: "내용", icon: "ri-file-text-line" },
                {
                  key: "analytics",
                  label: "피드백",
                  icon: "ri-bar-chart-line",
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap flex items-center ${
                    activeTab === tab.key
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <div className="w-4 h-4 flex items-center justify-center mr-2">
                    <i className={tab.icon}></i>
                  </div>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === "content" && (
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    답변 내용
                  </h3>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {archive.answer}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    사용 기업
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {archive.companies.map((company, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    태그
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {archive.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {archive.analytics.wordCount}
                    </div>
                    <div className="text-sm text-blue-800">총 글자 수</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">
                      {archive.analytics.sentenceCount}
                    </div>
                    <div className="text-sm text-green-800">문장 수</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-2">
                      {archive.analytics.avgSentenceLength}
                    </div>
                    <div className="text-sm text-purple-800">
                      평균 문장 길이
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    주요 키워드
                  </h3>
                  <div className="space-y-3">
                    {archive.analytics.keywords.map((keyword, index) => (
                      <div key={index} className="flex items-center">
                        <span className="w-16 text-sm text-gray-600">
                          {keyword.word}
                        </span>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{
                                width: `${
                                  (keyword.count /
                                    archive.analytics.keywords[0].count) *
                                  100
                                }%`,
                              }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {keyword.count}회
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "versions" && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  수정 이력
                </h3>
                <div className="space-y-4">
                  {archive.versions.map((version, index) => (
                    <div
                      key={index}
                      className="flex items-start p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-medium text-blue-600">
                          v{version.version}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <span className="font-medium text-gray-900">
                            {version.company}
                          </span>
                          <span className="text-sm text-gray-500">
                            {version.date}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {version.changes}
                        </p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium whitespace-nowrap">
                        이 버전 보기
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "related" && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  관련 답변
                </h3>
                <div className="space-y-4">
                  {archive.relatedAnswers.map((related, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                            {related.category}
                          </span>
                          <span className="text-sm text-blue-600 font-medium">
                            유사도 {related.similarity}%
                          </span>
                        </div>
                        <p className="text-gray-700">{related.question}</p>
                      </div>
                      <Link
                        href={`/archive/${related.id}`}
                        className="ml-4 text-blue-600 hover:text-blue-700 text-sm font-medium whitespace-nowrap"
                      >
                        상세보기
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center space-x-4 mt-8">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
            수정하기
          </button>

          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
            복사하기
          </button>
        </div>
      </div>
    </div>
  );
}
