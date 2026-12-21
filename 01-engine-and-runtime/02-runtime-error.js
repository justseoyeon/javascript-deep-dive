/**
 * 파싱은 통과하지만 실행 시점에 ReferenceError 발생.
 * 
 * 문법은 맞는데 실행하다 없는 변수를 부르면 실행은 되지만, 그 줄에서 ReferenceError 발생.
 * "시작" 찍힘.
 */


console.log("시작");
console.log(notDefinedVariable); // ReferenceError: notDefinedVariable is not defined
console.log("끝");
