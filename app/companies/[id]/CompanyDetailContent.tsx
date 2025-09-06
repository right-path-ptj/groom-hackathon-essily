"use client";

import { useState } from "react";
import Link from "next/link";

const mockCompanyDetail = {
  id: 1,
  name: "네이버",
  industry: "IT/인터넷",
  employees: "3,000+",
  founded: "1999",
  location: "경기 성남시 분당구",
  logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20blue%20and%20green%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=120&height=120&seq=companylogo1&orientation=squarish",
  description:
    "네이버는 한국 최대의 인터넷 서비스 기업으로, 검색 포털을 시작으로 다양한 온라인 서비스를 제공하고 있습니다. 현재는 글로벌 IT 기업으로 성장하여 AI, 클라우드, 핀테크, 커머스 등 다양한 분야에서 혁신적인 서비스를 개발하고 있습니다.",
  vision: "기술로 연결된 세상, 더 나은 미래를 만듭니다",
  coreValues: [
    {
      title: "사용자 중심",
      description: "모든 서비스는 사용자의 편의와 만족을 최우선으로 합니다",
    },
    {
      title: "기술 혁신",
      description: "최신 기술을 바탕으로 지속적인 혁신을 추구합니다",
    },
    {
      title: "상생과 협력",
      description: "파트너와 함께 성장하며 생태계 발전에 기여합니다",
    },
    {
      title: "사회적 책임",
      description: "기업의 사회적 역할을 다하며 지속가능한 발전을 추구합니다",
    },
  ],
  idealTalent: [
    "창의적 사고와 도전 정신을 가진 인재",
    "사용자 관점에서 생각할 수 있는 인재",
    "기술에 대한 열정과 학습 의지가 강한 인재",
    "팀워크와 소통을 중시하는 인재",
    "글로벌 마인드를 가진 인재",
  ],
  benefits: [
    "경쟁력 있는 연봉 및 성과급",
    "4대 보험 + 퇴직연금",
    "연차 15일 + 리프레시 휴가",
    "교육비 지원 (연 200만원)",
    "건강검진 및 의료비 지원",
    "점심식사 및 카페테리아 제공",
    "자율 출퇴근제 및 재택근무",
    "사내 헬스장 및 휴게시설",
  ],
  techStack: [
    "Java",
    "Spring",
    "JavaScript",
    "React",
    "Vue.js",
    "Node.js",
    "Python",
    "Kubernetes",
    "Docker",
    "AWS",
  ],
  currentJobs: [
    {
      id: 1,
      title: "프론트엔드 개발자",
      department: "서비스개발",
      experience: "신입~3년",
      deadline: "2024-02-15",
      tags: ["React", "TypeScript", "JavaScript"],
    },
    {
      id: 2,
      title: "백엔드 개발자",
      department: "플랫폼개발",
      experience: "3년~5년",
      deadline: "2024-02-20",
      tags: ["Java", "Spring", "MSA"],
    },
    {
      id: 3,
      title: "AI 엔지니어",
      department: "AI연구소",
      experience: "5년 이상",
      deadline: "2024-02-25",
      tags: ["Python", "TensorFlow", "PyTorch"],
    },
  ],
  recentNews: [
    {
      title: "네이버, AI 기반 검색 서비스 고도화",
      date: "2024-01-15",
      summary: "초거대언어모델 HyperCLOVA X를 활용한 검색 서비스 품질 향상",
    },
    {
      title: "네이버페이, 해외 진출 확대",
      date: "2024-01-10",
      summary: "동남아시아 시장을 중심으로 핀테크 서비스 확장",
    },
    {
      title: "네이버클라우드플랫폼, 신규 서비스 출시",
      date: "2024-01-05",
      summary: "엔터프라이즈 고객을 위한 AI 솔루션 패키지 제공",
    },
  ],
  statistics: {
    applicants: 2547,
    averageScore: 87.2,
    competitionRate: "32:1",
    preferredUniversities: ["서울대", "연세대", "고려대", "KAIST", "포스텍"],
  },
};

export default function CompanyDetailContent({
  params,
}: {
  params: { id: string };
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const company = mockCompanyDetail;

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
        <div className="mb-6">
          <Link
            href="/jobs"
            className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
          >
            <div className="w-4 h-4 flex items-center justify-center mr-1">
              <i className="ri-arrow-left-line"></i>
            </div>
            채용공고 목록으로 돌아가기
          </Link>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-8 text-white">
            <div className="flex items-center space-x-6">
              <img
                src={company.logo}
                alt={company.name}
                className="w-24 h-24 rounded-lg bg-white p-3"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                <p className="text-blue-100 text-lg mb-4">{company.vision}</p>
                <div className="flex flex-wrap gap-4 text-blue-200">
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-building-line"></i>
                    </div>
                    {company.industry}
                  </span>
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-team-line"></i>
                    </div>
                    {company.employees}
                  </span>
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-calendar-line"></i>
                    </div>
                    설립 {company.founded}
                  </span>
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-map-pin-line"></i>
                    </div>
                    {company.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {[
                {
                  key: "overview",
                  label: "기업 개요",
                  icon: "ri-building-line",
                },
                { key: "culture", label: "기업 문화", icon: "ri-heart-line" },
                { key: "jobs", label: "채용 정보", icon: "ri-briefcase-line" },
                {
                  key: "analytics",
                  label: "지원 분석",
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
            {activeTab === "overview" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    회사 소개
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {company.description}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    핵심 가치
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {company.coreValues.map((value, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-6">
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {value.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    기술 스택
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {company.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    최근 소식
                  </h2>
                  <div className="space-y-4">
                    {company.recentNews.map((news, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 mb-1">
                              {news.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                              {news.summary}
                            </p>
                          </div>
                          <span className="text-sm text-gray-500 ml-4">
                            {news.date}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === "culture" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    인재상
                  </h2>
                  <div className="bg-blue-50 rounded-lg p-6">
                    <ul className="space-y-3">
                      {company.idealTalent.map((talent, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-5 h-5 flex items-center justify-center mt-0.5 mr-3">
                            <i className="ri-check-line text-blue-600"></i>
                          </div>
                          <span className="text-gray-700">{talent}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    복리후생
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {company.benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="w-5 h-5 flex items-center justify-center mr-3">
                          <i className="ri-gift-line text-green-600"></i>
                        </div>
                        <span className="text-gray-700 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === "jobs" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    현재 채용 중인 포지션
                  </h2>
                  <span className="text-sm text-gray-500">
                    {company.currentJobs.length}개 포지션
                  </span>
                </div>

                <div className="space-y-4">
                  {company.currentJobs.map((job, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {job.title}
                          </h3>
                          <div className="flex items-center text-sm text-gray-500 space-x-4">
                            <span>{job.department}</span>
                            <span>{job.experience}</span>
                            <span className="text-red-600 font-medium">
                              ~{job.deadline}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex space-x-3">
                        <Link
                          href={`/jobs/${job.id}`}
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm text-center transition-colors whitespace-nowrap"
                        >
                          상세보기
                        </Link>
                        <Link
                          href={`/cover-letter/write?jobId=${job.id}`}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm text-center transition-colors whitespace-nowrap"
                        >
                          자소서 작성
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    지원 현황 분석
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 rounded-lg p-6 text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {company.statistics.applicants.toLocaleString()}
                      </div>
                      <div className="text-sm text-blue-800">총 지원자 수</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-6 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        {company.statistics.averageScore}
                      </div>
                      <div className="text-sm text-green-800">
                        평균 자소서 점수
                      </div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-6 text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">
                        {company.statistics.competitionRate}
                      </div>
                      <div className="text-sm text-purple-800">평균 경쟁률</div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    주요 출신 대학
                  </h2>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex flex-wrap gap-3">
                      {company.statistics.preferredUniversities.map(
                        (university, index) => (
                          <span
                            key={index}
                            className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium border"
                          >
                            {university}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </section>

                <section>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <div className="flex items-start">
                      <div className="w-6 h-6 flex items-center justify-center mr-3 mt-0.5">
                        <i className="ri-lightbulb-line text-yellow-600"></i>
                      </div>
                      <div>
                        <h3 className="font-medium text-yellow-800 mb-2">
                          자소서 작성 팁
                        </h3>
                        <p className="text-yellow-700 text-sm">
                          네이버 지원 시에는 사용자 중심 사고와 기술적 역량을
                          균형있게 어필하는 것이 중요합니다. 구체적인 프로젝트
                          경험과 성과를 수치로 제시하고, 네이버의 서비스에 대한
                          관심과 이해를 보여주세요.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
