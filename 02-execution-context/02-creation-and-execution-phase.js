// 생성 단계에서 함수 본문까지 함께 등록되어 선언보다 위에서도 호출 가능
console.log("함수 선언문 호출:", greet());

// 생성 단계에서 undefined로 초기화되어 에러 대신 undefined 출력
console.log("var 선언 전:", varValue);

// 생성 단계에서 이름은 등록되지만 초기화 전(TDZ)이라 접근 시 ReferenceError 발생
try {
  console.log("let 선언 전:", letValue);
} catch (error) {
  console.log("let 선언 전 에러:", error.name, "-", error.message); // Cannot access 'letValue' before initialization
}

var varValue = "var 할당됨";
let letValue = "let 할당됨";

function greet() {
  return "안녕하세요";
}

// 실행 단계에서 할당이 끝난 뒤의 값
console.log("var 선언 후:", varValue);
console.log("let 선언 후:", letValue);
