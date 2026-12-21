console.log("함수 선언문:", declared());

// var 함수 표현식은 생성 단계에서 undefined로 초기화되므로 호출 시 TypeError 발생
try {
  varFn();
} catch (error) {
  console.log("var 함수 표현식:", error.name, "-", error.message);
}

// const 화살표 함수는 초기화 전(TDZ)이므로 ReferenceError 발생
try {
  constFn();
} catch (error) {
  console.log("const 화살표 함수:", error.name, "-", error.message);
}

function declared() {
  return "선언 전 호출 가능";
}

var varFn = function () {
  return "var 함수";
};

const constFn = () => "const 함수";
