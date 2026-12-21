/**
 * JavaScript 엔진 (ex. V8) vs JavaScript 런타임 (ex. 브라우저, Node.js)
 *
 * 1. JavaScript 엔진: 코드 파싱 및 실행, 콜 스택, 메모리 힙, GC
 *                     ECMAScript 표준 내장 객체 (Object, Array, Map, Set, Promise, Symbol 등)
 *
 * 2. JavaScript 런타임: JS 엔진 + 호스트 API (DOM, fetch, setTimeout, fs 등) + 이벤트 루프/큐
 *                       호스트 API는 ECMAScript 언어 명세에 들어있지 않고 런타임이 제공
 */

console.log("Array.prototype.map:", typeof Array.prototype.map); // function, 언어 표준
console.log("Promise:", typeof Promise); // function, 언어 표준

// 호스트 환경(Node.js vs 브라우저)에 따라 존재 여부가 달라지는 API
console.log("setTimeout:", typeof setTimeout); // function, 브라우저와 Node.js 런타임이 모두 제공
console.log("process:", typeof process); // object, Node.js 전용 객체. 브라우저 콘솔에서 실행하면 undefined 
console.log("window:", typeof window); // undefined, 브라우저 런타임 전용 객체
console.log("document:", typeof document); // undefined, 브라우저 런타임 전용 객체 

// ES2020 표준 전역 객체 참조
console.log("globalThis === global:", typeof global !== "undefined" && globalThis === global); // true
console.log("globalThis === window:", typeof window !== "undefined" && globalThis === window); // false
