/**
 * 검증 개념: JavaScript 엔진(ECMAScript 표준)과 런타임(호스트 환경)의 구분
 * 실행 환경: Node.js (>=22.0.0) 또는 브라우저 개발자 도구 콘솔
 *
 * 예상 출력 (Node.js):
 *   Array.prototype.map: function
 *   Promise: function
 *   setTimeout: function
 *   process (Node.js 전용): object
 *   window (브라우저 전용): undefined
 *   document (브라우저 전용): undefined
 *   globalThis === global (Node.js): true
 *
 * 예상 출력 (브라우저 콘솔):
 *   Array.prototype.map: function
 *   Promise: function
 *   setTimeout: function
 *   process (Node.js 전용): undefined
 *   window (브라우저 전용): object
 *   document (브라우저 전용): object
 *   (브라우저에서는 global이 없으므로 globalThis === window가 true)
 */

// 1. 엔진(ECMAScript 표준)이 제공하는 기능
console.log("Array.prototype.map:", typeof Array.prototype.map);
console.log("Promise:", typeof Promise);

// 2. 런타임(호스트 환경)이 제공하는 기능
console.log("setTimeout:", typeof setTimeout);
console.log("process (Node.js 전용):", typeof process);
console.log("window (브라우저 전용):", typeof window);
console.log("document (브라우저 전용):", typeof document);

// 3. 환경에 상관없이 전역 객체를 가리키는 표준 식별자 (ES2020)
console.log(
  "globalThis === global (Node.js):",
  typeof global !== "undefined" && globalThis === global
);
console.log(
  "globalThis === window (브라우저):",
  typeof window !== "undefined" && globalThis === window
);
