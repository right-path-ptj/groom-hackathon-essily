"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import JobCard from "./JobCard";
import JobFilter from "./JobFilter";

const mockJobs = [
  {
    id: 1,
    company: "네이버",
    title: "프론트엔드 개발자",
    location: "판교",
    deadline: "2024-02-15",
    experience: "신입~3년",
    tags: ["React", "TypeScript", "JavaScript"],
    isBookmarked: false,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20blue%20and%20green%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company1&orientation=squarish",
  },
  {
    id: 2,
    company: "카카오",
    title: "백엔드 개발자",
    location: "판교",
    deadline: "2024-02-20",
    experience: "경력 2~5년",
    tags: ["Java", "Spring", "MySQL"],
    isBookmarked: true,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20yellow%20and%20black%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company2&orientation=squarish",
  },
  {
    id: 3,
    company: "삼성전자",
    title: "AI 연구원",
    location: "수원",
    deadline: "2024-02-25",
    experience: "경력 3~7년",
    tags: ["Python", "TensorFlow", "ML"],
    isBookmarked: false,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20blue%20and%20silver%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company3&orientation=squarish",
  },
  {
    id: 4,
    company: "라인",
    title: "모바일 앱 개발자",
    location: "강남",
    deadline: "2024-02-18",
    experience: "신입~2년",
    tags: ["Swift", "Kotlin", "React Native"],
    isBookmarked: false,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20green%20and%20white%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company4&orientation=squarish",
  },
  {
    id: 5,
    company: "토스",
    title: "풀스택 개발자",
    location: "서울",
    deadline: "2024-02-22",
    experience: "경력 1~4년",
    tags: ["Node.js", "React", "AWS"],
    isBookmarked: true,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20blue%20and%20white%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company5&orientation=squarish",
  },
  {
    id: 6,
    company: "쿠팡",
    title: "데이터 엔지니어",
    location: "송파",
    deadline: "2024-02-28",
    experience: "경력 2~6년",
    tags: ["Python", "Spark", "Kafka"],
    isBookmarked: false,
    logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20clean%20minimalist%20design%2C%20orange%20and%20black%20colors%2C%20professional%20corporate%20identity%2C%20simple%20geometric%20shapes%20on%20white%20background&width=80&height=80&seq=company6&orientation=squarish",
  },
];

export default function JobsPage() {
  const [jobs, setJobs] = useState(mockJobs);
  const [filteredJobs, setFilteredJobs] = useState(mockJobs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    location: "",
    experience: "",
    category: "",
  });

  useEffect(() => {
    let filtered = jobs;

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    if (selectedFilters.location) {
      filtered = filtered.filter(
        (job) => job.location === selectedFilters.location
      );
    }

    if (selectedFilters.experience) {
      filtered = filtered.filter((job) =>
        job.experience.includes(selectedFilters.experience)
      );
    }

    setFilteredJobs(filtered);
  }, [searchTerm, selectedFilters, jobs]);

  const handleBookmark = (jobId: number) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, isBookmarked: !job.isBookmarked } : job
      )
    );
  };

  const handleFilterChange = (filters: any) => {
    setSelectedFilters(filters);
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">채용공고</h1>
          <p className="text-gray-600">
            관심 있는 기업의 최신 채용공고를 확인하고 맞춤 자기소개서를
            작성해보세요
          </p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="기업명, 직무, 키워드로 검색"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <JobFilter onFilterChange={handleFilterChange} />
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                총{" "}
                <span className="font-semibold text-blue-600">
                  {filteredJobs.length}
                </span>
                개의 채용공고
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">정렬:</span>
                <select className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8">
                  <option>최신순</option>
                  <option>마감임박순</option>
                  <option>인기순</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onBookmark={() => handleBookmark(job.id)}
                />
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                  <i className="ri-search-line text-2xl text-gray-400"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-gray-500">다른 키워드로 검색해보세요</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
