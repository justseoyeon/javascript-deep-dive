/**
 * SyntaxError: Unexpected token ';'
 * 
 * 실행 전 파싱 단계에서 SyntaxError가 발생해 첫 줄도 실행되지 않음
 * 문법이 틀리면 실행조차 안되고 바로 Syntax Error. "시작" 안찍힘
 */

console.log("시작");
const a = ;
console.log("끝");
