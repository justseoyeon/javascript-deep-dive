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
console.log("call:", detachedGreet.call(other)); // this를 other로 설정. 안녕, other.name
console.log("apply:", detachedGreet.apply(other)); // this를 other로 설정. 안녕, other.name

const boundGreet = detachedGreet.bind(other);
console.log("bind:", boundGreet()); // this를 other로 설정. 안녕, other.name

// 생성자 호출: 새로 만들어지는 인스턴스가 this
function Person(name) {
  this.name = name;
}
const p = new Person("지우");
console.log("new 호출:", p.name);



/** 
 * call : fn.call(this로 지정할 것, 인자1, 인자2, ...) 바로 실행
 * apply : fn.apply(this로 지정할 것, [인자1, 인자2, ...]) 바로 실행
 * bind : fn.bind(this로 지정할 것, 인자1, ...) this가 고정된 새 함수 반환
*/
function intro(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const user_ = { name: "서연" };

intro.call(user_, "안녕", "!");        // 즉시 실행 "안녕, 서연!"
intro.apply(user_, ["안녕", "!"]);     // 즉시 실행 (배열로 전달) "안녕, 서연!"

const bound = intro.bind(user_); // 실행 X, 새 함수만 반환
bound("!");                             // 나중에 호출 → "안녕, 서연!"