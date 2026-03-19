export function formatDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
  
    return `${year}년 ${month}월 ${day}일`;
  }
  
  export function formatDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
  
    return `${year}-${month}-${day}`;
  }
  
  export function moveDate(date, diff) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + diff);
    return newDate;
  }

  export function getInputDateValue(date) {
    return formatDateKey(date);
  }