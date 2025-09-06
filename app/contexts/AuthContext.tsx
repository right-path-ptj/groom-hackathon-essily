// app/contexts/AuthContext.tsx
"use client";

import {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from "react";
import axios from "axios"; // API 호출을 위해 axios 사용

// 사용자 정보 타입 정의 (백엔드 응답에 맞춰 수정)
interface User {
  id: number;
  email: string;
  name: string;
  // ... 기타 사용자 정보
}

// Context가 가지게 될 값들의 타입 정의
interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
}

// Context 생성 (초기값은 undefined)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Context를 제공하는 Provider 컴포넌트
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // 앱 첫 로딩 시 인증 상태 확인 중

  useEffect(() => {
    // 컴포넌트가 마운트될 때 로그인 상태를 확인하는 함수
    const checkUserStatus = async () => {
      try {
        // 백엔드에 사용자 정보를 요청하는 API (쿠키가 자동으로 전송됨)
        const response = await axios.get(
          "https://essaily.site/api/v1/members/me"
        );
        if (response.data) {
          setUser(response.data);
        }
      } catch (error) {
        // API 호출 실패 시 (토큰이 없거나 만료됨) user는 null 상태 유지
        console.error("사용자 인증 상태 확인 실패:", error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkUserStatus();
  }, []); // 빈 배열을 전달하여 최초 1회만 실행

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    // 로그아웃 API 호출 (선택 사항)
    // await axios.post("https://essaily.site/api/logout");
    setUser(null);
  };

  const value = {
    user,
    isLoggedIn: !!user, // user 객체가 있으면 true, 없으면 false
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Context를 쉽게 사용하기 위한 Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth는 AuthProvider 내부에서 사용해야 합니다.");
  }
  return context;
}
