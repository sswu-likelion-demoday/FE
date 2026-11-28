// 비어있는 수정 개수 → "하나의", "두 개의" 처럼 읽히는 문구
const countWords = { 1: "하나의", 2: "두 개의", 3: "세 개의", 4: "네 개의" };

export const toCountText = (count) => countWords[count] ?? `${count}개의`;
