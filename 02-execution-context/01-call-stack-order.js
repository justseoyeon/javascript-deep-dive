const x = "전역";

function second() {
  const z = "second";
  console.log("3:", x, z);
  // 현재 콜 스택이 [전역 -> first -> second]로 쌓인 상태 확인
  console.trace("second 내부 스택");
}

function first() {
  const y = "first";
  console.log("2:", x, y);
  second();
  console.log("4:", y);
}

console.log("1:", x);
first();
console.log("5:", x);

// 초기 동기 코드가 끝나 전역 컨텍스트가 pop된 뒤, 빈 스택 위에서 콜백이 실행됨
setTimeout(() => {
  console.log("6: setTimeout 콜백 내부에서 전역 x 접근 ->", x);
  console.trace("setTimeout 콜백 스택");
}, 0);
