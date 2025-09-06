"use client";

import Link from "next/link";
import { useAuth } from "./contexts/AuthContext";

export default function Home() {
  const { isLoading, isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}

      <header className="bg-white shadow-sm">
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
              </span>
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
                className="text-gray-700 hover:text-blue-600 text-xl"
              >
                내 정보
              </Link>

              {/* ✅ 로딩 중일 때는 빈칸, 로딩 끝나면 로그인 여부 체크 */}
              {/* {!isLoading &&
                (isLoggedIn ? (
                  <Link
                    href="/profile"
                    className="text-gray-700 hover:text-blue-600 text-xl"
                  >
                    내 정보
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-blue-600 text-xl"
                  >
                    로그인
                  </Link>
                ))} */}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20office%20workspace%20with%20young%20professionals%20working%20on%20laptops%2C%20bright%20and%20clean%20environment%20with%20blue%20and%20white%20color%20scheme%2C%20professional%20atmosphere%2C%20minimalist%20design%2C%20natural%20lighting%20streaming%20through%20windows%2C%20contemporary%20furniture%2C%20collaborative%20workspace%20setting&width=1920&height=800&seq=hero-bg&orientation=landscape')`,
          }}
        >
          <div className="absolute inset-0 bg-white/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI가 도와주는
            <br />
            <span className="text-blue-600">맞춤형 자기소개서</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            기업의 인재상과 채용 공고를 분석하여 당신만의 완벽한 자기소개서를
            작성해보세요. 더 이상 막막하지 않습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Link
              href="/cover-letter/create"
              className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 cursor-pointer whitespace-nowrap"
            >
              자기소개서 작성하기
            </Link> */}
            <Link
              href="/jobs"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 cursor-pointer whitespace-nowrap"
            >
              채용공고 둘러보기
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                115만+
              </div>
              <div className="text-lg text-gray-700">전국 취업준비생</div>
              <div className="text-sm text-gray-500 mt-1">2025년 기준</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                19,940건
              </div>
              <div className="text-lg text-gray-700">상반기 채용공고</div>
              <div className="text-sm text-gray-500 mt-1">IT 분야</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">88.1%</div>
              <div className="text-lg text-gray-700">자소서 작성 고민</div>
              <div className="text-sm text-gray-500 mt-1">구직자 대상 조사</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              왜 자소서AI를 선택해야 할까요?
            </h2>
            <p className="text-xl text-gray-600">
              기업 맞춤형 분석부터 개인화된 피드백까지
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-brain-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                AI 맞춤 작성
              </h3>
              <p className="text-gray-600 mb-6">
                기업의 인재상과 채용 공고를 분석하여 당신에게 최적화된
                자기소개서를 AI가 직접 작성해드립니다.
              </p>
              <Link
                href="/jobs"
                className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
              >
                지금 시작하기 →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-feedback-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                전문가 피드백
              </h3>
              <p className="text-gray-600 mb-6">
                STAR 기법, 논리 흐름, 기업 적합도까지 체계적인 분석으로 완벽한
                자기소개서를 완성하세요.
              </p>
              <Link
                href="/feedback"
                className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
              >
                피드백 받기 →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-archive-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                스마트 아카이브
              </h3>
              <p className="text-gray-600 mb-6">
                이전에 작성한 자기소개서를 학습하여 새로운 지원서에 재활용할 수
                있는 문항을 추천해드립니다.
              </p>
              <Link
                href="/archive"
                className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
              >
                아카이브 보기 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              간단한 3단계로 완성
            </h2>
            <p className="text-xl text-gray-600">
              복잡한 과정 없이 쉽고 빠르게
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                채용공고 선택
              </h3>
              <p className="text-gray-600">
                지원하고 싶은 기업의 채용공고를 선택하거나 직접 입력하세요.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                AI 자동 작성
              </h3>
              <p className="text-gray-600">
                기업 분석을 바탕으로 AI가 맞춤형 자기소개서를 작성해드립니다.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                피드백 & 완성
              </h3>
              <p className="text-gray-600">
                전문가 수준의 피드백으로 자기소개서를 더욱 완벽하게
                다듬어보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            지금 바로 시작해보세요
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            더 이상 자기소개서 때문에 고민하지 마세요
          </p>
          <Link
            href="/signup"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap"
          >
            무료로 시작하기
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <i className="ri-file-edit-line text-white text-lg"></i>
                </div>
                <span className="text-xl font-bold">자소서AI</span>
              </div>
              <p className="text-gray-400">
                AI 기술로 완벽한 자기소개서를 작성하세요.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">서비스</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/jobs"
                    className="hover:text-white cursor-pointer"
                  >
                    채용공고
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cover-letter"
                    className="hover:text-white cursor-pointer"
                  >
                    자기소개서 작성
                  </Link>
                </li>
                <li>
                  <Link
                    href="/feedback"
                    className="hover:text-white cursor-pointer"
                  >
                    피드백
                  </Link>
                </li>
                <li>
                  <Link
                    href="/archive"
                    className="hover:text-white cursor-pointer"
                  >
                    아카이브
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">지원</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/help"
                    className="hover:text-white cursor-pointer"
                  >
                    도움말
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white cursor-pointer"
                  >
                    문의하기
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white cursor-pointer">
                    자주 묻는 질문
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">회사</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white cursor-pointer"
                  >
                    회사소개
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white cursor-pointer"
                  >
                    개인정보처리방침
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-white cursor-pointer"
                  >
                    이용약관
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 자소서AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
