"use client";

import Link from "next/link";

const mockJobDetail = {
  id: 1,
  company: "네이버",
  title: "프론트엔드 개발자",
  location: "판교",
  deadline: "2025-10-15",
  experience: "신입~3년",
  salary: "3,500만원 ~ 5,000만원",
  employment: "정규직",
  tags: ["React", "TypeScript", "JavaScript"],
  logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20blue%20and%20green%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=120&height=120&seq=companydetail1&orientation=squarish",
  description:
    "네이버는 전 세계 사용자들에게 혁신적인 기술 서비스를 제공하는 글로벌 IT 기업입니다. 검색, 커머스, 핀테크, 콘텐츠 등 다양한 분야에서 사용자 중심의 서비스를 개발하고 있습니다.",
  requirements: [
    "컴퓨터공학 또는 관련 전공 학사 이상",
    "JavaScript, HTML, CSS에 대한 깊은 이해",
    "React, Vue.js 등 모던 프레임워크 경험",
    "RESTful API 연동 경험",
    "Git을 활용한 협업 경험",
  ],
  preferredSkills: [
    "TypeScript 사용 경험",
    "웹 성능 최적화 경험",
    "테스트 코드 작성 경험",
    "모바일 웹 개발 경험",
    "오픈소스 기여 경험",
  ],
  benefits: [
    "4대 보험 + 퇴직연금",
    "연차 15일 + 리프레시 휴가 5일",
    "교육비 지원 (연 200만원)",
    "건강검진 + 의료비 지원",
    "점심식사 제공",
    "카페테리아 무료 이용",
  ],
  culture: [
    "수평적 조직문화",
    "자율 출퇴근제",
    "재택근무 가능",
    "개인 성장 지원",
    "창의적 아이디어 존중",
  ],
  questions: [
    "지원동기 및 입사 후 포부를 기술해 주세요. (1000자 이내)",
    "프론트엔드 개발 관련 프로젝트 경험이나 성과를 구체적으로 기술해 주세요. (1000자 이내)",
    "팀워크를 발휘한 경험과 그 결과를 구체적인 사례로 설명해 주세요. (800자 이내)",
    "새로운 기술을 학습하고 적용한 경험을 기술해 주세요. (800자 이내)",
  ],
};

export default function JobDetailContent({
  params,
}: {
  params: { id: string };
}) {
  const job = mockJobDetail;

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
              <Link href="/jobs" className="text-blue-600 font-medium text-xl">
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
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-12 text-white">
            <div className="flex items-start space-x-6">
              <img
                src={job.logo}
                alt={job.company}
                className="w-20 h-20 rounded-lg bg-white p-2"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
                <h2 className="text-xl font-medium mb-4">{job.company}</h2>
                <div className="flex flex-wrap gap-4 text-blue-100">
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-map-pin-line"></i>
                    </div>
                    {job.location}
                  </span>
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-time-line"></i>
                    </div>
                    {job.experience}
                  </span>
                  <span className="flex items-center">
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-calendar-line"></i>
                    </div>
                    ~{job.deadline}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold mb-2">{job.salary}</div>
                <div className="text-blue-100">{job.employment}</div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <section>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    회사 소개
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {job.description}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    자격 요건
                  </h3>
                  <ul className="space-y-2">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-5 h-5 flex items-center justify-center mt-0.5 mr-3">
                          <i className="ri-check-line text-green-600"></i>
                        </div>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    우대 사항
                  </h3>
                  <ul className="space-y-2">
                    {job.preferredSkills.map((skill, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-5 h-5 flex items-center justify-center mt-0.5 mr-3">
                          <i className="ri-star-line text-blue-600"></i>
                        </div>
                        <span className="text-gray-700">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    자기소개서 문항
                  </h3>
                  <div className="space-y-4">
                    {job.questions.map((question, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-start">
                          <span className="bg-blue-600 text-white text-sm font-medium px-2 py-1 rounded mr-3 whitespace-nowrap">
                            문항 {index + 1}
                          </span>
                          <p className="text-gray-700">{question}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-6">
                <div className="sticky top-6">
                  <Link
                    href={`/cover-letter/write?jobId=${job.id}`}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg text-center block transition-colors whitespace-nowrap"
                  >
                    이 공고로 자기소개서 작성하기
                  </Link>
                  <button className="w-full mt-3 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors whitespace-nowrap">
                    관심공고 저장
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
