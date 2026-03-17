import type { Todo } from "../types/Todo";

// 1. Date 객체를 "YYYY-MM-DD" 문자열로 변환
export const formatDateToISO = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// 2. 특정 날짜 페이지에 노출 여부 결정
export const isVisibleOnDate = (todo: Todo, targetDate: string): boolean => {
  const start = todo.createdAt;
  const end = todo.dueDate;

  if (!end) return start === targetDate;
  return targetDate >= start && targetDate <= end;
};

// 3. 마감 당일 여부 확인
export const checkIsDDay = (
  dueDate: string | null,
  targetDate: string,
): boolean => {
  return !!dueDate && dueDate === targetDate;
};

export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
