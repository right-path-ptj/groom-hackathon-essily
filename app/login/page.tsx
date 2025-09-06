"use client";

import Link from "next/link";
// handleSocialLogin과 관련된 useState는 이제 필요 없습니다.
// import { useState } from "react";

export default function LoginPage() {
  // email, password 관련 로직은 이메일 로그인을 위해 남겨둘 수 있습니다.
  // 여기서는 소셜 로그인에 집중하므로 관련 없는 코드는 생략합니다.

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          {/* ... 로고 및 제목 부분은 동일 ... */}
          <Link href="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <i className="ri-file-edit-line text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold text-gray-900">자소서AI</span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">로그인</h2>
          <p className="text-gray-600">
            계정에 로그인하여 자기소개서 작성을 시작하세요
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* 소셜 로그인 링크 */}
          <div className="space-y-3 mb-6">
            {/* Google 로그인 */}
            <a
              href="https://essaily.site/oauth2/authorization/google"
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors whitespace-nowrap"
            >
              <img
                src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
                alt="Google"
                className="w-5 h-5 mr-3"
              />
              Google로 로그인
            </a>

            {/* Kakao 로그인 */}
            <a
              href="https://essaily.site/oauth2/authorization/kakao"
              className="w-full flex items-center justify-center px-4 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors whitespace-nowrap"
            >
              <div className="w-5 h-5 mr-3 bg-gray-900 rounded flex items-center justify-center">
                <i className="ri-chat-3-fill text-yellow-400 text-sm"></i>
              </div>
              카카오로 로그인
            </a>

            {/* Naver 로그인 */}
            <a
              href="https://essaily.site/oauth2/authorization/naver"
              className="w-full flex items-center justify-center px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors whitespace-nowrap"
            >
              <div className="w-5 h-5 mr-3 bg-white rounded flex items-center justify-center">
                <span className="text-green-500 font-bold text-xs">N</span>
              </div>
              네이버로 로그인
            </a>
          </div>
        </div>

        {/* ... 추가 정보 부분은 동일 ... */}
      </div>
    </div>
  );
}
