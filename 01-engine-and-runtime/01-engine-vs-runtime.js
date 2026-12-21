console.log("Array.prototype.map:", typeof Array.prototype.map);
console.log("Promise:", typeof Promise);

// 호스트 환경(Node.js vs 브라우저)에 따라 존재 여부가 달라지는 API
console.log("setTimeout:", typeof setTimeout);
console.log("process:", typeof process);
console.log("window:", typeof window);
console.log("document:", typeof document);

// ES2020 표준 전역 객체 참조
console.log("globalThis === global:", typeof global !== "undefined" && globalThis === global);
console.log("globalThis === window:", typeof window !== "undefined" && globalThis === window);
