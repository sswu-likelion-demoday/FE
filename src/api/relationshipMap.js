import { BASE_URL } from "./config";

// 수정맵(수정원) 조회: 최근 한 달 이내 관계 목록
// { me: { userId, nickname },
//   relationships: [{ relationshipId, chatRoomId,
//     partner: { userId, nickname, profileImageUrl, profileImageUnlocked },
//     relationshipStatus: "ACTIVE" | "COMPLETED", currentStage: { stage, name } }] }
export const getRelationshipMap = async () => {
  const token = sessionStorage.getItem("accessToken");

  const res = await fetch(`${BASE_URL}/relationship-map`, {
    method: "GET",
    cache: "no-store",
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.success) {
    throw new Error(body?.message || "수정맵 조회에 실패했습니다.");
  }
  return body.data;
};
