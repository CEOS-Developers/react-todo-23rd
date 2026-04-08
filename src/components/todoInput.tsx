export default function TodoInput() {
  const todoCount = () => {};

  return (
    <>
      {/* 전체 박스 */}
      <div className="flex justify-center items-center bg-white w-80 rounded-2xl px-4 py-3 gap-2">
        {/* 인풋창 */}
        <input
          type="text"
          placeholder="오늘의 할일을 적어주세요!"
          className="flex-1 outline-none"
        />
        {/* 투두 개수 */}
        <span>{todoCount}개</span>
        {/* 등록 버튼 */}
        <button className="bg-bg-yellow px-2 py-1 rounded-lg">등록</button>
      </div>
    </>
  );
}
