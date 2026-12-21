let x = "바깥";

{
  // let x가 호이스팅되지 않았다면 바깥 "바깥"이 출력되어야 하지만,
  // 블록 생성 단계에서 안쪽 x가 먼저 등록되어 TDZ ReferenceError가 발생함
  try {
    console.log(x); // ReferenceError - Cannot access 'x' before initialization
  } catch (error) {
    console.log("블록 내 선언 전 접근:", error.name, "-", error.message);
  }

  let x = "안쪽";
  console.log("블록 내 선언 후 접근:", x);
}

console.log("블록 밖 접근:", x);
