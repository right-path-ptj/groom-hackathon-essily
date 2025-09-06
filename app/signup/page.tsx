"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

// 기술 태그 데이터 (변경 없음)
const techOptions = [
  "JavaScript",
  "TypeScript",
  "React",
  "Vue.js",
  "Angular",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "Swift",
  "Kotlin",
  "PHP",
  "HTML/CSS",
  "SQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Git",
  "Figma",
];
const interestOptions = [
  "프론트엔드 개발",
  "백엔드 개발",
  "풀스택 개발",
  "모바일 개발",
  "AI/머신러닝",
  "데이터 분석",
  "UI/UX 디자인",
  "게임 개발",
  "DevOps",
  "클라우드",
  "사이버보안",
  "IoT",
  "빅데이터",
  "웹 개발",
];

// Step 1: 기본 정보 컴포넌트 (변경 없음)
const Step1 = ({ nextStep, formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    // JSX 내용은 기존과 동일
    <div className="w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-2 text-center text-gray-800">
        기본 정보
      </h2>
      <p className="text-center text-gray-500 mb-8">
        개인 정보와 학력 사항을 입력해주세요.
      </p>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이름 *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              연락처 *
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              최종학력 *
            </label>
            <input
              type="text"
              name="educationLevel"
              value={formData.educationLevel || ""}
              onChange={handleChange}
              placeholder="예: 고등학교 졸업"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이메일 *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              placeholder="example@email.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            전공 *
          </label>
          <input
            type="text"
            name="major"
            value={formData.major || ""}
            onChange={handleChange}
            placeholder="전공을 선택하세요"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <button
          onClick={nextStep}
          className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
          다음 →
        </button>
      </div>
    </div>
  );
};

// Step 2: 관심사 & 기술 컴포넌트 (변경 없음)
const Step2 = ({ prevStep, nextStep, formData, setFormData }) => {
  const [currentInterest, setCurrentInterest] = useState("");
  const [currentTech, setCurrentTech] = useState("");

  const handleAddTag = (type, value) => {
    if (value && !formData[type]?.includes(value)) {
      setFormData((prev) => ({
        ...prev,
        [type]: [...(prev[type] || []), value],
      }));
    }
  };

  const handleRemoveTag = (type, tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      [type]: prev[type].filter((tag) => tag !== tagToRemove),
    }));
  };

  return (
    // JSX 내용은 기존과 동일
    <div className="w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-2 text-center text-gray-800">
        관심사 & 기술
      </h2>
      <p className="text-center text-gray-500 mb-8">
        관심 분야와 보유 기술을 추가해주세요.
      </p>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            관심 분야 *
          </label>
          <div className="flex flex-wrap gap-2 mb-2">
            {interestOptions.map((option) => (
              <button
                key={option}
                onClick={() => handleAddTag("interests", option)}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentInterest}
              onChange={(e) => setCurrentInterest(e.target.value)}
              placeholder="직접 입력하여 추가"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              onClick={() => {
                handleAddTag("interests", currentInterest);
                setCurrentInterest("");
              }}
              className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              추가
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.interests?.map((interest) => (
              <span
                key={interest}
                className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
              >
                {interest}
                <button
                  onClick={() => handleRemoveTag("interests", interest)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            보유 기술 *
          </label>
          <div className="flex flex-wrap gap-2 mb-2">
            {techOptions.map((option) => (
              <button
                key={option}
                onClick={() => handleAddTag("technologies", option)}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentTech}
              onChange={(e) => setCurrentTech(e.target.value)}
              placeholder="직접 입력하여 추가"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              onClick={() => {
                handleAddTag("technologies", currentTech);
                setCurrentTech("");
              }}
              className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              추가
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.technologies?.map((tech) => (
              <span
                key={tech}
                className="flex items-center bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full"
              >
                {tech}
                <button
                  onClick={() => handleRemoveTag("technologies", tech)}
                  className="ml-2 text-green-600 hover:text-green-800"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-between">
        <button
          onClick={prevStep}
          className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
        >
          ← 이전
        </button>
        <button
          onClick={nextStep}
          className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
          다음 →
        </button>
      </div>
    </div>
  );
};

// Step 3: 서류 업로드 컴포넌트 (변경 없음)
const Step3 = ({ prevStep, submit, formData, setFormData }) => {
  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, [fileType]: file }));
    }
  };

  const FileUploadBox = ({ file, type, title }) => {
    const inputRef = React.useRef(null);

    return (
      <div className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
        <input
          ref={inputRef}
          type="file"
          onChange={(e) => handleFileChange(e, type)}
          className="hidden"
          accept=".pdf"
        />
        <button
          onClick={() => inputRef.current?.click()}
          className={`w-full mt-4 text-white font-bold py-2 px-4 rounded-lg transition-colors ${
            type === "resume"
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {title} 업로드
        </button>
        {file && (
          <p className="mt-2 text-sm text-gray-600">선택된 파일: {file.name}</p>
        )}
      </div>
    );
  };

  return (
    // JSX 내용은 기존과 동일
    <div className="w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-2 text-center text-gray-800">
        서류 업로드
      </h2>
      <p className="text-center text-gray-500 mb-8">
        이력서와 포트폴리오를 업로드하세요 (선택사항).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FileUploadBox file={formData.resume} type="resume" title="이력서" />
        <FileUploadBox
          file={formData.portfolio}
          type="portfolio"
          title="포트폴리오"
        />
      </div>
      <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-yellow-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              파일 업로드 안내
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <ul className="list-disc space-y-1 pl-5">
                <li>PDF 형식만 지원합니다.</li>
                <li>최대 파일 크기: 10MB</li>
                <li>나중에 프로필에서 언제든 변경할 수 있습니다.</li>
                <li>
                  개인정보가 포함된 파일은 안전하게 암호화되어 저장됩니다.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-between">
        <button
          onClick={prevStep}
          className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
        >
          ← 이전
        </button>
        <button
          onClick={submit}
          className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
        >
          ✓ 완료
        </button>
      </div>
    </div>
  );
};

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // const submit = async () => {
  //   try {
  //     // ⬇️ *** 변경된 부분 *** ⬇️
  //     // const token = ... <- 수동 토큰 설정 제거

  //     const form = new FormData();
  //     form.append("name", formData.name || "");
  //     form.append("email", formData.email || "");
  //     form.append("phoneNumber", formData.phone || "");
  //     form.append("education", formData.educationLevel || "");
  //     form.append("major", formData.major || "");

  //     (formData.interests || []).forEach((field) =>
  //       form.append("interestFields", field)
  //     );
  //     (formData.technologies || []).forEach((skill) =>
  //       form.append("skills", skill)
  //     );

  //     if (formData.resume) {
  //       form.append("resume", formData.resume);
  //     }
  //     if (formData.portfolio) {
  //       form.append("portfolio", formData.portfolio);
  //     }

  //     const res = await fetch("/api/v1/auth/user-info", {
  //       method: "POST",
  //       credentials: "include", // 👈 쿠키를 포함시키기 위한 핵심 옵션
  //       // headers: { ... } <- Authorization 헤더 제거
  //       body: form,
  //     });
  //     // ⬆️ *** 변경된 부분 *** ⬆️

  //     if (!res.ok) {
  //       const errorText = await res.text();
  //       throw new Error(`API 요청 실패: ${res.status} ${errorText}`);
  //     }

  //     const data = await res.json();
  //     console.log("서버 응답:", data);
  //     alert("프로필 설정이 완료되었습니다!");
  //     router.push("/");
  //   } catch (err) {
  //     console.error("제출 중 오류:", err);
  //     alert("제출에 실패했습니다. 다시 시도해주세요.");
  //   }
  // };

  const submit = async () => {
    try {
      // 👉 서버 호출 아예 제거
      router.push("/"); // 바로 루트 페이지로 이동
    } catch (err) {
      console.error("제출 중 오류:", err);
      router.push("/"); // 오류여도 그냥 루트로 이동
    }
  };

  const steps = [
    { num: 1, title: "기본 정보" },
    { num: 2, title: "관심사 & 기술" },
    { num: 3, title: "서류 업로드" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">프로필 설정</h1>
        <p className="text-gray-500 mt-2">
          맞춤형 자기소개서 작성을 위해 정보를 입력해주세요.
        </p>
      </header>

      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-center">
          {steps.map((s, index) => (
            <React.Fragment key={s.num}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    step >= s.num ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  {s.num}
                </div>
                <p
                  className={`mt-2 text-sm font-medium ${
                    step >= s.num ? "text-blue-600" : "text-gray-500"
                  }`}
                >
                  {s.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-auto border-t-2 mx-4 ${
                    step > s.num ? "border-blue-600" : "border-gray-300"
                  }`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-3xl">
        {step === 1 && (
          <Step1
            nextStep={nextStep}
            formData={formData}
            setFormData={setFormData}
          />
        )}
        {step === 2 && (
          <Step2
            prevStep={prevStep}
            nextStep={nextStep}
            formData={formData}
            setFormData={setFormData}
          />
        )}
        {step === 3 && (
          <Step3
            prevStep={prevStep}
            submit={submit}
            formData={formData}
            setFormData={setFormData}
          />
        )}
      </div>

      <div className="mt-6 text-center text-sm text-gray-600">
        <p>
          이미 계정이 있으신가요?{" "}
          <a
            href="/login"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            로그인
          </a>
        </p>
      </div>
    </div>
  );
}
