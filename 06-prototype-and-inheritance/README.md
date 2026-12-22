# 06. 프로토타입과 상속 (Prototype & Inheritance)

## 1. 이것은 무엇인가?

JavaScript는 클래스 기반 복사 상속이 아니라 **프로토타입(Prototype) 기반 위임 상속**을 사용합니다.

모든 객체는 자신에게 없는 프로퍼티나 메서드를 대신 찾아볼 상위 객체를 가리키는 숨겨진 링크(`[[Prototype]]`)를 가지고 있으며, 이 연결 고리를 **프로토타입 체인(Prototype Chain)**이라고 합니다.

```text
arr ([1, 2, 3])
  └──▶ Array.prototype (map, filter, push ...)
         └──▶ Object.prototype (hasOwnProperty, valueOf ...)
                └──▶ null (체인의 끝)
```

## 2. 왜 필요한가?

배열이나 인스턴스를 수천 개 만들 때마다 공통 메서드(`map`, `speak` 등)를 각 인스턴스에 복사하면 메모리가 낭비됩니다.
대신 공통 메서드를 `prototype` 객체에 **한 번만 정의**해 두고, 모든 인스턴스가 프로토타입 체인을 통해 **같은 함수 참조를 공유**합니다.

## 3. 자주 헷갈리는 구분: `함수.prototype` vs `Object.getPrototypeOf(객체)`

| 표현 | 의미 |
| --- | --- |
| **`함수.prototype`** | 그 함수가 `new`로 생성할 **자식(인스턴스)들에게 물려줄 부모 객체** (공용 메서드 창고) |
| **`Object.getPrototypeOf(객체)`** | **해당 객체 자기 자신의** 숨겨진 부모 링크(`[[Prototype]]`)를 조회하는 표준 메서드 |

- ES6의 `class`와 `extends`도 별도의 새로운 타입이 아니라 **생성자 함수 + 프로토타입 체인** 위에서 동작하는 문법 설탕(Syntactic Sugar)입니다. (`typeof Dog === "function"`)

## 4. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 4-1. 프로토타입 체인과 메서드 공유

- 파일: [`01-prototype-chain.js`](./01-prototype-chain.js)
- 실행: `node 06-prototype-and-inheritance/01-prototype-chain.js`

```text
arr의 프로토타입 === Array.prototype: true
Array.prototype의 프로토타입 === Object.prototype: true
Object.prototype의 프로토타입 === null: true
arr 자체에 map 보유?: false
Array.prototype에 map 보유?: true
arr.map === otherArr.map: true
```

- `arr` 자체에는 `map`이 없지만 `Array.prototype`에서 찾아 사용하며, 서로 다른 배열 인스턴스가 동일한 `map` 함수 참조를 공유합니다.

### 4-2. `class`와 `extends`의 프로토타입 체인

- 파일: [`02-class-and-prototype.js`](./02-class-and-prototype.js)
- 실행: `node 06-prototype-and-inheritance/02-class-and-prototype.js`

```text
초코가 소리를 냅니다.
초코: 멍멍!
typeof Dog: function
dog 자체에 speak 보유?: false
Animal.prototype에 speak 보유?: true
dog -> Dog.prototype: true
Dog.prototype -> Animal.prototype: true
dog instanceof Dog: true
dog instanceof Animal: true
```

- `extends`는 `Dog.prototype`의 부모를 `Animal.prototype`으로 연결하여 `dog → Dog.prototype → Animal.prototype → Object.prototype → null` 체인을 구성합니다.

## 5. 실무에서는 언제 중요한가?

- **내장 객체 프로토타입 오염 방지**: `Array.prototype`이나 `Object.prototype`을 직접 수정하면 모든 객체/배열에 영향을 주어 라이브러리 충돌과 예측 불가능한 버그를 유발합니다.
- **객체 프로퍼티 순회 주의**: `for...in`은 프로토타입 체인의 열거 가능한 프로퍼티까지 순회하므로, 객체 자신의 프로퍼티만 다룰 때는 `Object.keys()`, `Object.entries()`, `Object.hasOwn()`을 사용하는 것이 안전합니다.
