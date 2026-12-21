function createCounter() {
  let count = 0;

  return function () {
    count += 1;
    return count;
  };
}

// createCounter 실행이 끝난 뒤에도 반환된 함수가 count 환경을 계속 참조함
const counterA = createCounter();
console.log("counterA:", counterA());// 1
console.log("counterA:", counterA());// 2
console.log("counterA:", counterA());// 3

// 호출할 때마다 독립적인 클로저 환경이 새로 생성됨
const counterB = createCounter();
console.log("counterB:", counterB());// 1
console.log("counterA:", counterA());// 4
