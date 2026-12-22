const arr = [1, 2, 3];

// arr -> Array.prototype -> Object.prototype -> null 체인 확인
const proto1 = Object.getPrototypeOf(arr);
const proto2 = Object.getPrototypeOf(proto1);
const proto3 = Object.getPrototypeOf(proto2);

console.log("arr의 프로토타입 === Array.prototype:", proto1 === Array.prototype); // true 
console.log("Array.prototype의 프로토타입 === Object.prototype:", proto2 === Object.prototype); // true 
console.log("Object.prototype의 프로토타입 === null:", proto3 === null); // true

// map은 arr 자신이 가진 프로퍼티가 아니라 Array.prototype에서 위임받아 사용함
console.log("arr 자체에 map 보유?:", Object.hasOwn(arr, "map")); // false
console.log("Array.prototype에 map 보유?:", Object.hasOwn(Array.prototype, "map")); // true

// 서로 다른 배열 인스턴스가 같은 map 함수 참조를 공유함
const otherArr = [4, 5];
console.log("arr.map === otherArr.map:", arr.map === otherArr.map); // true
