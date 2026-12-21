# 05. `this` 바인딩 (`this` Binding)

## 1. 이것은 무엇인가?

`this`는 함수가 실행될 때 **자신이 속한 객체 또는 호출 주체**를 가리키는 특수한 식별자입니다.

렉시컬 스코프가 함수를 **선언한 위치**로 결정되는 것과 달리, **일반 함수의 `this`는 함수를 호출하는 방식**에 따라 동적으로 결정됩니다.

## 2. `this`가 결정되는 4가지 규칙 (+ 화살표 함수)

| 호출 방식 | `this`가 가리키는 대상 |
| --- | --- |
| **메서드 호출 (`obj.fn()`)** | 점(`.`) 바로 앞의 객체 (`obj`) |
| **일반 함수 호출 (`fn()`)** | 엄격 모드(ESM 기본)에서는 `undefined`, 비엄격 모드에서는 전역 객체 |
| **명시적 바인딩 (`call`, `apply`, `bind`)** | 첫 번째 인자로 직접 전달한 객체 |
| **생성자 호출 (`new Fn()`)** | 새로 생성되는 인스턴스 객체 |
| **화살표 함수 (`() => {}`)** | 자체 `this`가 없으며, **선언된 바깥 스코프의 `this`**를 그대로 사용 (렉시컬 `this`) |

### `call` · `apply` · `bind` 비교

| 메서드 | 실행 시점 | 인자 전달 방식 | 반환값 |
| --- | --- | --- | --- |
| `call` | 즉시 실행 | 쉼표로 나열 (`fn.call(obj, a, b)`) | 함수 실행 결과 |
| `apply` | 즉시 실행 | 배열로 전달 (`fn.apply(obj, [a, b])`) | 함수 실행 결과 |
| `bind` | 실행 안 함 | 쉼표로 나열 (`fn.bind(obj, a, b)`) | `this`가 고정된 새 함수 |

## 3. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 3-1. 호출 패턴별 `this` 바인딩

- 파일: [`01-this-call-patterns.js`](./01-this-call-patterns.js)
- 실행: `node 05-this-binding/01-this-call-patterns.js`

```text
메서드 호출: 안녕, 서연
일반 함수 호출: 안녕, undefined
call: 안녕, 민수
apply: 안녕, 민수
bind: 안녕, 민수
new 호출: 지우
```

- `user.greet`을 변수(`detachedGreet`)에 꺼내 일반 함수로 호출하면 `user`와의 연결이 끊어져 `this`가 `undefined`가 됩니다.
- `call`, `apply`, `bind`로 `other` 객체를 명시적으로 바인딩하면 `this`가 `other`를 가리킵니다.

### 3-2. 콜백에서 일반 함수 vs 화살표 함수의 `this`

- 파일: [`02-arrow-function-this.js`](./02-arrow-function-this.js)
- 실행: `node 05-this-binding/02-arrow-function-this.js`

```text
일반 함수 콜백 this.name: undefined
화살표 함수 콜백 this.name: 카운트다운
```

- `setTimeout`에 넘긴 일반 함수 콜백은 타이머 런타임이 단독으로 호출하므로 바깥 메서드(`startWithRegular`)의 `this`(`timer`)를 이어받지 못합니다.
- 화살표 함수 콜백은 자체 `this`를 만들지 않고 바깥 메서드(`startWithArrow`)의 `this`(`timer`)를 그대로 참조합니다.

## 4. 실무에서는 언제 중요한가?

- **콜백 및 이벤트 핸들러**: 객체의 메서드를 콜백으로 그대로 넘기면 `this`가 바뀔 수 있으므로 화살표 함수로 감싸거나 `.bind()`로 고정해야 합니다.
- **객체 메서드에 화살표 함수 주의**: 객체의 최상위 메서드를 화살표 함수로 선언하면 `this`가 그 객체를 가리키지 않고 바깥 스코프(모듈 최상단에서는 `undefined`)를 가리키므로, 메서드 자체는 일반 함수(`method() {}`)로 선언하고 내부 콜백에 화살표 함수를 쓰는 것이 안전합니다.
