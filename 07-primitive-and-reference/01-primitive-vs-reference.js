// 원시 값은 값 자체가 복사됨
let a = 10;
let b = a;
b = 20;
console.log("원시 값 a, b:", a, b);

// 참조 값은 메모리 주소가 복사되어 같은 객체를 가리킴
const user1 = { name: "서연" };
const user2 = user1;
user2.name = "민수";
console.log("참조 값 user1, user2:", user1.name, user2.name);
console.log("user1 === user2:", user1 === user2);

// 내용이 같아도 서로 다른 객체 리터럴은 주소가 다름
const objA = { id: 1 };
const objB = { id: 1 };
console.log("objA === objB:", objA === objB);
console.log("Object.is(objA, objB):", Object.is(objA, objB));
