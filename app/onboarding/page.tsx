'use client';

import { useState } from 'react';
import Link from 'next/link';

const schoolOptions = [
  '서울대학교', '연세대학교', '고려대학교', '성균관대학교', '한양대학교',
  '중앙대학교', '경희대학교', '서강대학교', '이화여자대학교', '동국대학교',
  '건국대학교', '홍익대학교', '숭실대학교', '국민대학교', '단국대학교',
  '카이스트', '포스텍', '기타'
];

const majorOptions = [
  '컴퓨터공학과', '소프트웨어학과', '전자공학과', '정보통신공학과', '산업공학과',
  '경영학과', '경제학과', '국어국문학과', '영어영문학과', '심리학과',
  '디자인학과', '미술학과', '건축학과', '기계공학과', '화학공학과', '기타'
];

const interestSuggestions = [
  '프론트엔드 개발', '백엔드 개발', '풀스택 개발', '모바일 앱 개발', 'AI/머신러닝',
  '데이터 분석', 'UI/UX 디자인', '게임 개발', '블록체인', 'DevOps',
  '클라우드', '사이버보안', 'IoT', '빅데이터', '웹 개발'
];

const skillSuggestions = [
  'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js',
  'Python', 'Java', 'C++', 'Swift', 'Kotlin', 'PHP', 'Go',
  'HTML/CSS', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Git', 'Figma'
];

export default function OnboardingPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    graduation: '',
    school: '',
    major: '',
    interests: [] as string[],
    skills: [] as string[],
    customInterest: '',
    customSkill: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState({
    resume: null as File | null,
    portfolio: null as File | null
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = (type: 'interests' | 'skills', tag: string) => {
    if (tag.trim() && !formData[type].includes(tag.trim())) {
      setFormData(prev => ({
        ...prev,
        [type]: [...prev[type], tag.trim()]
      }));
    }
  };

  const removeTag = (type: 'interests' | 'skills', index: number) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleCustomTagAdd = (type: 'interests' | 'skills') => {
    const customField = type === 'interests' ? 'customInterest' : 'customSkill';
    const value = formData[customField];
    if (value.trim()) {
      addTag(type, value);
      setFormData(prev => ({
        ...prev,
        [customField]: ''
      }));
    }
  };

  const handleFileUpload = (type: 'resume' | 'portfolio', file: File) => {
    if (file.type === 'application/pdf' && file.size <= 10 * 1024 * 1024) {
      setFiles(prev => ({
        ...prev,
        [type]: file
      }));
    } else {
      alert('PDF 파일만 업로드 가능하며, 최대 10MB까지 지원됩니다.');
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    // 실제로는 여기서 API 호출하여 사용자 정보 저장
    setTimeout(() => {
      setIsLoading(false);
      // 프로필 페이지로 이동
      window.location.href = '/profile';
    }, 2000);
  };

  const isStep1Valid = formData.name && formData.phone && formData.graduation && formData.school && formData.major;
  const isStep2Valid = formData.interests.length > 0 && formData.skills.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <i className="ri-file-edit-line text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold text-gray-900">자소서AI</span>
            </Link>
            <div className="text-sm text-gray-500">
              {currentStep}/3 단계
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">프로필 설정</h1>
          <p className="text-gray-600">맞춤형 자기소개서 작성을 위해 정보를 입력해주세요</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map(step => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-4 ${
                    step < currentStep ? 'bg-blue-500' : 'bg-gray-200'
                  }`} style={{ width: '120px' }}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>기본 정보</span>
            <span>관심사 & 기술</span>
            <span>서류 업로드</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-8">
          {/* Step 1: 기본 정보 */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">기본 정보</h2>
                <p className="text-gray-600">개인 정보와 학력 사항을 입력해주세요</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">이름 *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="이름을 입력하세요"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">연락처 *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="010-0000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">졸업 예정 *</label>
                  <input
                    type="month"
                    value={formData.graduation}
                    onChange={(e) => handleInputChange('graduation', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">학교 *</label>
                  <div className="relative">
                    <select
                      value={formData.school}
                      onChange={(e) => handleInputChange('school', e.target.value)}
                      className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    >
                      <option value="">학교를 선택하세요</option>
                      {schoolOptions.map(school => (
                        <option key={school} value={school}>{school}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">전공 *</label>
                  <div className="relative">
                    <select
                      value={formData.major}
                      onChange={(e) => handleInputChange('major', e.target.value)}
                      className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    >
                      <option value="">전공을 선택하세요</option>
                      {majorOptions.map(major => (
                        <option key={major} value={major}>{major}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: 관심사 & 기술 */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">관심사 & 기술</h2>
                <p className="text-gray-600">관심 분야와 보유 기술을 추가해주세요</p>
              </div>

              {/* 관심 분야 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">관심 분야 *</label>
                
                {/* 추천 태그 */}
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-2">추천 분야 (클릭하여 추가)</div>
                  <div className="flex flex-wrap gap-2">
                    {interestSuggestions.map(interest => (
                      <button
                        key={interest}
                        onClick={() => addTag('interests', interest)}
                        disabled={formData.interests.includes(interest)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors whitespace-nowrap ${
                          formData.interests.includes(interest)
                            ? 'bg-blue-100 text-blue-700 cursor-not-allowed'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 직접 입력 */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={formData.customInterest}
                    onChange={(e) => handleInputChange('customInterest', e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleCustomTagAdd('interests')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="직접 입력하여 추가"
                  />
                  <button
                    onClick={() => handleCustomTagAdd('interests')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap"
                  >
                    추가
                  </button>
                </div>

                {/* 선택된 태그 */}
                <div className="flex flex-wrap gap-2">
                  {formData.interests.map((interest, index) => (
                    <span 
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
                    >
                      {interest}
                      <button 
                        onClick={() => removeTag('interests', index)}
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

              {/* 보유 기술 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">보유 기술 *</label>
                
                {/* 추천 태그 */}
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-2">추천 기술 (클릭하여 추가)</div>
                  <div className="flex flex-wrap gap-2">
                    {skillSuggestions.map(skill => (
                      <button
                        key={skill}
                        onClick={() => addTag('skills', skill)}
                        disabled={formData.skills.includes(skill)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors whitespace-nowrap ${
                          formData.skills.includes(skill)
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 직접 입력 */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={formData.customSkill}
                    onChange={(e) => handleInputChange('customSkill', e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleCustomTagAdd('skills')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="직접 입력하여 추가"
                  />
                  <button
                    onClick={() => handleCustomTagAdd('skills')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap"
                  >
                    추가
                  </button>
                </div>

                {/* 선택된 태그 */}
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center"
                    >
                      {skill}
                      <button 
                        onClick={() => removeTag('skills', index)}
                        className="ml-2 text-green-600 hover:text-green-800"
                      >
                        <div className="w-3 h-3 flex items-center justify-center">
                          <i className="ri-close-line text-xs"></i>
                        </div>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: 서류 업로드 */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">서류 업로드</h2>
                <p className="text-gray-600">이력서와 포트폴리오를 업로드하세요 (선택사항)</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 이력서 업로드 */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <i className="ri-file-text-line text-2xl text-blue-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">이력서</h3>
                      <p className="text-sm text-gray-500">PDF 형식의 이력서를 업로드하세요</p>
                    </div>
                  </div>
                  
                  {files.resume ? (
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{files.resume.name}</p>
                          <p className="text-sm text-gray-500">
                            {(files.resume.size / 1024 / 1024).toFixed(2)}MB
                          </p>
                        </div>
                        <button 
                          onClick={() => setFiles(prev => ({ ...prev, resume: null }))}
                          className="text-red-600 hover:text-red-700"
                        >
                          <div className="w-5 h-5 flex items-center justify-center">
                            <i className="ri-delete-bin-line"></i>
                          </div>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                      <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                        <i className="ri-upload-line text-2xl text-gray-400"></i>
                      </div>
                      <p className="text-gray-500 mb-2">이력서를 드래그하거나 클릭하여 업로드</p>
                      <p className="text-xs text-gray-400">PDF, 최대 10MB</p>
                    </div>
                  )}

                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload('resume', e.target.files[0])}
                    className="hidden"
                    id="resume-upload"
                  />
                  <label
                    htmlFor="resume-upload"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer text-center block whitespace-nowrap"
                  >
                    {files.resume ? '이력서 교체' : '이력서 업로드'}
                  </label>
                </div>

                {/* 포트폴리오 업로드 */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <i className="ri-briefcase-line text-2xl text-purple-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">포트폴리오</h3>
                      <p className="text-sm text-gray-500">프로젝트 포트폴리오를 업로드하세요</p>
                    </div>
                  </div>
                  
                  {files.portfolio ? (
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{files.portfolio.name}</p>
                          <p className="text-sm text-gray-500">
                            {(files.portfolio.size / 1024 / 1024).toFixed(2)}MB
                          </p>
                        </div>
                        <button 
                          onClick={() => setFiles(prev => ({ ...prev, portfolio: null }))}
                          className="text-red-600 hover:text-red-700"
                        >
                          <div className="w-5 h-5 flex items-center justify-center">
                            <i className="ri-delete-bin-line"></i>
                          </div>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                      <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                        <i className="ri-upload-line text-2xl text-gray-400"></i>
                      </div>
                      <p className="text-gray-500 mb-2">포트폴리오를 드래그하거나 클릭하여 업로드</p>
                      <p className="text-xs text-gray-400">PDF, 최대 10MB</p>
                    </div>
                  )}

                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload('portfolio', e.target.files[0])}
                    className="hidden"
                    id="portfolio-upload"
                  />
                  <label
                    htmlFor="portfolio-upload"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer text-center block whitespace-nowrap"
                  >
                    {files.portfolio ? '포트폴리오 교체' : '포트폴리오 업로드'}
                  </label>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                    <i className="ri-information-line text-yellow-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-yellow-900 mb-1">파일 업로드 안내</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• PDF 형식만 지원합니다</li>
                      <li>• 최대 파일 크기: 10MB</li>
                      <li>• 나중에 프로필에서 언제든 변경할 수 있습니다</li>
                      <li>• 개인정보가 포함된 파일은 안전하게 암호화되어 저장됩니다</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-8 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center mr-2">
                <i className="ri-arrow-left-line"></i>
              </div>
              이전
            </button>

            {currentStep < 3 ? (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !isStep1Valid) ||
                  (currentStep === 2 && !isStep2Valid)
                }
                className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors whitespace-nowrap"
              >
                다음
                <div className="w-4 h-4 flex items-center justify-center ml-2">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg transition-colors whitespace-nowrap"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    저장 중...
                  </>
                ) : (
                  <>
                    <div className="w-4 h-4 flex items-center justify-center mr-2">
                      <i className="ri-check-line"></i>
                    </div>
                    완료
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}