"use client";

import { useState } from "react";
import { useRef } from "react";

import Link from "next/link";

const mockProfile = {
  name: "박태정",
  email: "taejeongb64@gmail.com",
  phone: "010-5534-9692",
  school: "상명대학교",
  major: "컴퓨터공학과",
  graduation: "2024-02",
  interests: ["프론트엔드 개발", "웹 개발", "React", "TypeScript"],
  skills: ["JavaScript", "React", "Node.js", "Python", "Git"],
  avatar:
    "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20young%20korean%20person%20smiling%2C%20clean%20business%20casual%20attire%2C%20modern%20office%20background%2C%20professional%20portrait%20photography%20style%2C%20high%20quality&width=150&height=150&seq=profileavatar&orientation=squarish",
  resume: {
    fileName: "박태정_자소서.pdf",
    uploadDate: "2024-01-15",
    size: "245KB",
  },
  portfolio: {
    fileName: "포트폴리오_박태정.pdf",
    uploadDate: "2024-01-18",
    size: "1.2MB",
  },
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(mockProfile);
  const [activeTab, setActiveTab] = useState("basic");
  const [isEditing, setIsEditing] = useState(false);
  const [isAddingInterest, setIsAddingInterest] = useState(false);
  const [newInterest, setNewInterest] = useState("");
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const imageInput = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: string, value: string) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ... handleInputChange 함수 아래에 추가 ...

  // ▼▼▼ 2. 이미지 변경 핸들러 함수 추가 ▼▼▼
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // 이미지 URL을 profile 상태에 업데이트
        handleInputChange("avatar", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSkillsChange = (skills: string[]) => {
    setProfile((prev) => ({
      ...prev,
      skills: skills,
    }));
  };

  const handleInterestsChange = (interests: string[]) => {
    setProfile((prev) => ({
      ...prev,
      interests: interests,
    }));
  };

  const handleAddInterest = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newInterest.trim() !== "") {
      e.preventDefault(); // form 제출 방지
      // 중복되지 않은 항목만 추가
      if (!profile.interests.includes(newInterest.trim())) {
        handleInterestsChange([...profile.interests, newInterest.trim()]);
      }
      setNewInterest(""); // 입력창 초기화
      setIsAddingInterest(false); // 버튼으로 다시 전환
    }
  };

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newSkill.trim() !== "") {
      e.preventDefault();
      if (!profile.skills.includes(newSkill.trim())) {
        handleSkillsChange([...profile.skills, newSkill.trim()]);
      }
      setNewSkill("");
      setIsAddingSkill(false);
    }
  };

  const saveProfile = () => {
    setIsEditing(false);
    // 실제로는 여기서 API 호출
    alert("프로필이 저장되었습니다.");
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
                className="text-gray-700 hover:text-blue-600 text-xl"
              >
                피드백
              </Link>
              <Link
                href="/profile"
                className="text-blue-600 font-medium text-xl"
              >
                내 정보
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">내 정보</h1>
          <p className="text-gray-600">
            개인정보, 이력서, 포트폴리오를 관리하세요
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-12 text-white">
            <div className="flex items-center space-x-6">
              <div className="relative">
                {/* <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-24 h-24 rounded-full border-4 border-white object-cover"
                />

                <input
                  type="file"
                  accept="image/*"
                  ref={imageInput}
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                /> */}

                {/* <button
                  onClick={() => imageInput.current?.click()}
                  className="absolute bottom-0 right-0 bg-white text-blue-600 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-camera-line"></i>
                  </div>
                </button> */}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{profile.name}</h2>
                <p className="text-blue-100 mb-1">
                  {profile.school} {profile.major}
                </p>
                <p className="text-blue-100">{profile.email}</p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {isEditing ? "편집 취소" : "프로필 편집"}
              </button>
              <Link
                href="/archive"
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                아카이브
              </Link>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {[
                { key: "basic", label: "기본 정보", icon: "ri-user-line" },
                {
                  key: "documents",
                  label: "서류 관리",
                  icon: "ri-file-text-line",
                },
                { key: "stats", label: "활동 통계", icon: "ri-bar-chart-line" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 whitespace-nowrap ${
                    activeTab === tab.key
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className={tab.icon}></i>
                  </div>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === "basic" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이메일
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      연락처
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      최종학력
                    </label>
                    <input
                      type="text"
                      value={profile.school}
                      onChange={(e) =>
                        handleInputChange("school", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      전공
                    </label>
                    <input
                      type="text"
                      value={profile.major}
                      onChange={(e) =>
                        handleInputChange("major", e.target.value)
                      }
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    관심 분야
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {profile.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
                      >
                        {interest}
                        {isEditing && (
                          <button /* ...삭제 버튼... */>{/* ... */}</button>
                        )}
                      </span>
                    ))}

                    {/* ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ 이 부분이 핵심 변경사항 ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ */}

                    {/* 조건 1: 편집 모드이고, '추가 중'이 아닐 때 => '+ 추가' 버튼을 보여줌 */}
                    {isEditing && !isAddingInterest && (
                      <button
                        onClick={() => setIsAddingInterest(true)}
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + 추가
                      </button>
                    )}

                    {/* 조건 2: 편집 모드이고, '추가 중'일 때 => 입력창을 보여줌 */}
                    {isEditing && isAddingInterest && (
                      <input
                        type="text"
                        value={newInterest}
                        onChange={(e) => setNewInterest(e.target.value)}
                        onKeyDown={handleAddInterest}
                        onBlur={() => {
                          setIsAddingInterest(false);
                          setNewInterest("");
                        }}
                        placeholder="입력 후 Enter"
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        autoFocus
                      />
                    )}
                    {/* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    보유 기술
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center"
                      >
                        {skill}
                        {isEditing && (
                          <button
                            onClick={() =>
                              handleSkillsChange(
                                profile.skills.filter((_, i) => i !== index)
                              )
                            }
                            className="ml-2 text-green-600 hover:text-green-800"
                          >
                            <div className="w-3 h-3 flex items-center justify-center">
                              <i className="ri-close-line text-xs"></i>
                            </div>
                          </button>
                        )}
                      </span>
                    ))}

                    {/* ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ 이 부분이 핵심 변경사항 ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ */}

                    {/* 조건 1: 편집 모드이고, '스킬 추가 중'이 아닐 때 => '+ 추가' 버튼을 보여줌 */}
                    {isEditing && !isAddingSkill && (
                      <button
                        onClick={() => setIsAddingSkill(true)}
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        + 추가
                      </button>
                    )}

                    {/* 조건 2: 편집 모드이고, '스킬 추가 중'일 때 => 입력창을 보여줌 */}
                    {isEditing && isAddingSkill && (
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={handleAddSkill}
                        onBlur={() => {
                          setIsAddingSkill(false);
                          setNewSkill("");
                        }}
                        placeholder="입력 후 Enter"
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        autoFocus
                      />
                    )}
                    {/* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */}
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      취소
                    </button>
                    <button
                      onClick={saveProfile}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap"
                    >
                      저장
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === "documents" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <i className="ri-file-text-line text-2xl text-blue-600"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">이력서</h3>
                        <p className="text-sm text-gray-500">
                          PDF 형식의 이력서를 업로드하세요
                        </p>
                      </div>
                    </div>

                    {profile.resume ? (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {profile.resume.fileName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {profile.resume.size} •{" "}
                              {profile.resume.uploadDate}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <div className="w-5 h-5 flex items-center justify-center">
                                <i className="ri-download-line"></i>
                              </div>
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <div className="w-5 h-5 flex items-center justify-center">
                                <i className="ri-delete-bin-line"></i>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                          <i className="ri-upload-line text-2xl text-gray-400"></i>
                        </div>
                        <p className="text-gray-500">이력서를 업로드해주세요</p>
                      </div>
                    )}

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors whitespace-nowrap">
                      {profile.resume ? "이력서 교체" : "이력서 업로드"}
                    </button>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <i className="ri-briefcase-line text-2xl text-purple-600"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          포트폴리오
                        </h3>
                        <p className="text-sm text-gray-500">
                          프로젝트 포트폴리오를 업로드하세요
                        </p>
                      </div>
                    </div>

                    {profile.portfolio ? (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {profile.portfolio.fileName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {profile.portfolio.size} •{" "}
                              {profile.portfolio.uploadDate}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <div className="w-5 h-5 flex items-center justify-center">
                                <i className="ri-download-line"></i>
                              </div>
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <div className="w-5 h-5 flex items-center justify-center">
                                <i className="ri-delete-bin-line"></i>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                          <i className="ri-upload-line text-2xl text-gray-400"></i>
                        </div>
                        <p className="text-gray-500">
                          포트폴리오를 업로드해주세요
                        </p>
                      </div>
                    )}

                    <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors whitespace-nowrap">
                      {profile.portfolio
                        ? "포트폴리오 교체"
                        : "포트폴리오 업로드"}
                    </button>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <i className="ri-information-line text-yellow-600"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-yellow-900 mb-1">
                        파일 업로드 안내
                      </h4>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        <li>• PDF 형식만 지원합니다</li>
                        <li>• 최대 파일 크기: 10MB</li>
                        <li>
                          • 개인정보가 포함된 파일은 안전하게 암호화되어
                          저장됩니다
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "stats" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <i className="ri-file-text-line text-2xl text-blue-600"></i>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-900">7</p>
                        <p className="text-sm text-blue-700">작성한 자소서</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-bookmark-line text-2xl text-green-600"></i>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-900">12</p>
                        <p className="text-sm text-green-700">관심 공고</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <i className="ri-feedback-line text-2xl text-purple-600"></i>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-purple-900">5</p>
                        <p className="text-sm text-purple-700">받은 피드백</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      최근 활동
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="ri-file-text-line text-blue-600 text-sm"></i>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            네이버 자기소개서 작성 완료
                          </p>
                          <p className="text-xs text-gray-500">2024-01-20</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="ri-feedback-line text-green-600 text-sm"></i>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            카카오 자소서 피드백 완료
                          </p>
                          <p className="text-xs text-gray-500">2024-01-18</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <i className="ri-bookmark-line text-yellow-600 text-sm"></i>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            토스 채용공고 관심 등록
                          </p>
                          <p className="text-xs text-gray-500">2024-01-15</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      자소서 완성도
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">네이버</span>
                          <span className="text-sm font-medium text-green-600">
                            100%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: "100%" }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">카카오</span>
                          <span className="text-sm font-medium text-blue-600">
                            80%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: "80%" }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">토스</span>
                          <span className="text-sm font-medium text-yellow-600">
                            45%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-yellow-500 h-2 rounded-full"
                            style={{ width: "45%" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
