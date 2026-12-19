import { BASE_URL } from "./config";

export const checkStudentNumber = async (studentNumber) => {
  if (!/^[0-9]{8}$/.test(studentNumber)) {
    throw new Error("학번은 숫자 8자리로 입력해 주세요.");
  }
  const response = await fetch(
    `${BASE_URL}/auth/student-numbers/check?studentNumber=${encodeURIComponent(studentNumber)}`,
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "학번 중복 확인에 실패했습니다.");
  }

  return result.data.available;
};

export const sendVerificationEmail = async (email, purpose) => {
  const response = await fetch(`${BASE_URL}/auth/email/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, purpose }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "인증번호 발송에 실패했습니다.");
  }

  return result.data;
};

export const verifyEmail = async (email, verificationCode, purpose) => {
  if (!/^[0-9]{6}$/.test(verificationCode)) {
    throw new Error("인증번호는 숫자 6자리로 입력해 주세요.");
  }

  const response = await fetch(`${BASE_URL}/auth/email/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, verificationCode, purpose }),
  });

  const result = await response.json();

  if (
    !response.ok ||
    !result.success ||
    !result.data?.verified ||
    !result.data?.verificationToken
  ) {
    throw new Error(result.message || "이메일 인증에 실패했습니다.");
  }

  return result.data;
};

export const signup = async (signupData, profileImage) => {
  const formData = new FormData();

  formData.append("request", JSON.stringify(signupData));

  if (profileImage) {
    formData.append("profileImage", profileImage);
  }

  const response = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "회원가입에 실패했습니다.");
  }

  return result.data;
};

export const login = async (studentNumber, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      studentNumber,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "로그인에 실패했습니다.");
  }

  return result.data;
};

export const resetPassword = async (
  email,
  studentNumber,
  newPassword,
  verificationToken,
) => {
  const response = await fetch(`${BASE_URL}/auth/password/reset`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      studentNumber,
      newPassword,
      verificationToken,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "비밀번호 재설정에 실패했습니다.");
  }

  return result.data;
};

export const reissueToken = async (refreshToken) => {
  const response = await fetch(`${BASE_URL}/auth/reissue`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "토큰 재발급에 실패했습니다.");
  }

  return result.data;
};

export const logout = async (accessToken) => {
  const response = await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "로그아웃에 실패했습니다.");
  }

  return result.data;
};
