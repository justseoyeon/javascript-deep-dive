const user = {
  name: "서연",
  greet() {
    return `안녕, ${this?.name}`;
  },
};

// 메서드 호출: 점(.) 앞의 user가 this
console.log("메서드 호출:", user.greet());

// 메서드만 꺼내 일반 함수로 호출: ESM(strict mode)에서는 this가 undefined
const detachedGreet = user.greet;
console.log("일반 함수 호출:", detachedGreet());

// 명시적 바인딩: this를 직접 지정
const other = { name: "민수" };
console.log("call:", detachedGreet.call(other));
console.log("apply:", detachedGreet.apply(other));

const boundGreet = detachedGreet.bind(other);
console.log("bind:", boundGreet());

// 생성자 호출: 새로 만들어지는 인스턴스가 this
function Person(name) {
  this.name = name;
}
const p = new Person("지우");
console.log("new 호출:", p.name);
