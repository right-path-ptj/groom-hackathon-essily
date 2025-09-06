"use client";

import { useState } from "react";
import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const mockArchiveData = [
  {
    id: 1,
    category: "지원동기",
    question: "지원동기 및 입사 후 포부를 기술해 주세요.",
    answer:
      "저는 사용자 경험을 개선하는 프론트엔드 개발에 큰 관심을 가지고 있습니다. 특히 React를 활용한 모던 웹 개발에 흥미를 느끼며, 사용자 중심의 인터페이스를 만드는 것이 저의 목표입니다...",
    companies: ["네이버", "카카오"],
    tags: ["프론트엔드", "React", "사용자경험"],
    lastUsed: "2024-01-20",
    useCount: 3,
    rating: 4.5,
  },
  {
    id: 2,
    category: "경험/역량",
    question: "프로젝트 경험이나 성과를 구체적으로 기술해 주세요.",
    answer:
      "대학교 캡스톤 프로젝트에서 팀장을 맡아 웹 애플리케이션을 개발했습니다. React와 Node.js를 활용해 실시간 채팅 기능을 구현했으며, 사용자 경험 개선을 위해 반응형 디자인을 적용했습니다...",
    companies: ["네이버", "라인", "토스"],
    tags: ["팀장", "웹개발", "React", "Node.js"],
    lastUsed: "2024-01-18",
    useCount: 5,
    rating: 4.8,
  },
  {
    id: 3,
    category: "성격/장단점",
    question: "팀워크를 발휘한 경험을 설명해 주세요.",
    answer:
      "동아리 프로젝트에서 팀원들과의 원활한 소통을 통해 프로젝트를 성공적으로 완수한 경험이 있습니다. 각자의 강점을 파악하고 역할을 분배하여 효율적으로 작업을 진행했습니다...",
    companies: ["카카오", "삼성전자"],
    tags: ["팀워크", "소통", "리더십"],
    lastUsed: "2024-01-15",
    useCount: 2,
    rating: 4.2,
  },
  {
    id: 4,
    category: "성장과정",
    question: "새로운 기술을 학습한 경험을 기술해 주세요.",
    answer:
      "개인 프로젝트를 진행하면서 TypeScript를 처음 접하게 되었습니다. 처음에는 어려웠지만 공식 문서와 온라인 강의를 통해 꾸준히 학습했고, 현재는 프로젝트에 적극 활용하고 있습니다...",
    companies: ["토스", "쿠팡"],
    tags: ["자기계발", "TypeScript", "학습능력"],
    lastUsed: "2024-01-12",
    useCount: 1,
    rating: 4.0,
  },
  {
    id: 5,
    category: "입사후포부",
    question: "입사 후 달성하고 싶은 목표를 말씀해 주세요.",
    answer:
      "입사 후에는 먼저 팀에 빠르게 적응하여 기존 코드베이스를 이해하고, 점진적으로 기여도를 높여나가고 싶습니다. 장기적으로는 사용자 경험 개선에 기여하는 개발자가 되고 싶습니다...",
    companies: ["네이버"],
    tags: ["목표", "성장", "기여"],
    lastUsed: "2024-01-10",
    useCount: 4,
    rating: 4.3,
  },
];

const categories = [
  "전체",
  "지원동기",
  "경험/역량",
  "성격/장단점",
  "성장과정",
  "입사후포부",
];

export default function ArchivePage() {
  const [archiveData, setArchiveData] = useState(mockArchiveData);
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("lastUsed");

  const filteredData = archiveData
    .filter((item) => {
      const matchesCategory =
        selectedCategory === "전체" || item.category === selectedCategory;
      const matchesSearch =
        searchTerm === "" ||
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "useCount":
          return b.useCount - a.useCount;
        case "rating":
          return b.rating - a.rating;
        case "lastUsed":
        default:
          return (
            new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime()
          );
      }
    });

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
      <div className="bg-white shadow-sm border-b ">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            자기소개서 아카이브
          </h1>
          <p className="text-gray-600">
            기존에 작성한 답변들을 카테고리별로 정리하고 분석하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col items-center justify-center text-center">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-archive-line text-2xl text-blue-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {archiveData.length}
                </p>
                <p className="text-sm text-gray-500">저장된 답변</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-center w-full">
              <DotLottieReact
                src="https://lottie.host/7f2b5a9e-e84b-4e2c-9b2c-4f31041d3281/GUX1kA8gjF.lottie"
                loop
                autoplay
                style={{ width: "120px", height: "120px" }} // 원하는 크기로 조정
              />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col items-center justify-center text-center">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-building-line text-2xl text-purple-600"></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(archiveData.flatMap((item) => item.companies)).size}
                </p>
                <p className="text-sm text-gray-500">지원 기업 수</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="ri-search-line text-gray-400"></i>
                  </div>
                  <input
                    type="text"
                    placeholder="질문, 답변, 태그로 검색"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
                >
                  <option value="lastUsed">최근 사용순</option>
                  <option value="useCount">사용 횟수순</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6">
            {filteredData.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                  <i className="ri-archive-line text-2xl text-gray-400"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  저장된 답변이 없습니다
                </h3>
                <p className="text-gray-500 mb-4">
                  자기소개서를 작성하면 답변이 자동으로 저장됩니다
                </p>
                <Link
                  href="/cover-letter/write"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  자기소개서 작성하기
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredData.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                            {item.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-700 line-clamp-3">
                        {item.answer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>지원 기업:</span>
                          {item.companies.map((company, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 px-2 py-1 rounded text-xs"
                            >
                              {company}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Link
                          href={`/archive/${item.id}`}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
                        >
                          상세보기
                        </Link>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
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
