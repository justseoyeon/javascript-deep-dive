const value = "전역";

function printValue() {
  // 호출 위치가 아니라 선언 위치(전역)의 스코프를 참조함
  console.log("printValue 내부:", value);
}

function run() {
  const value = "run 내부";
  console.log("run 내부:", value);
  printValue();
}

run();
