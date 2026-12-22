# 07. 원시 값과 참조 값 (Primitive & Reference Values)

## 1. 이것은 무엇인가?

JavaScript의 데이터 타입은 메모리 저장 및 복사 방식에 따라 크게 두 가지로 나뉩니다.

- **원시 값 (Primitive Value)**: `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`
  - **불변(Immutable)**이며, 변수에 대입하거나 복사할 때 **값 자체**가 복사됩니다.
- **참조 값 (Reference Value)**: `Object`, `Array`, `Function`, `Map`, `Set` 등 모든 객체
  - **가변(Mutable)**이며, 실제 데이터는 메모리 힙(Heap)에 저장되고 변수에는 **메모리 주소(참조)**가 저장됩니다.
  - 다른 변수에 대입하면 객체가 복제되지 않고 **같은 메모리 주소를 공유**합니다.

## 2. 동등 비교: `===` vs `Object.is()`

`Object.is(a, b)`는 거의 `===`와 동일하게 동작하지만, 다음 두 가지 예외를 더 엄격하게 처리합니다.

| 비교 | `===` | `Object.is()` | 이유 |
| --- | --- | --- | --- |
| `NaN` vs `NaN` | `false` | `true` | `===`는 IEEE 754 규칙상 `NaN`을 서로 다르다고 보지만, `Object.is`는 같은 값으로 취급 |
| `+0` vs `-0` | `true` | `false` | 내부 비트 표현이 다른 부호 있는 0을 `Object.is`는 구분 |
| 객체 비교 (`{ id: 1 }` vs `{ id: 1 }`) | `false` | `false` | 둘 다 내용이 아닌 **메모리 주소**를 비교 |

## 3. 얕은 복사 vs 깊은 복사

- **얕은 복사 (Shallow Copy)**: 전개 연산자(`{ ...obj }`, `[...arr]`) 등은 **1단계 프로퍼티만** 새로 복사합니다. 안에 중첩된 객체가 있으면 그 중첩 객체는 여전히 같은 주소를 공유합니다.
- **깊은 복사 (Deep Copy)**: 중첩된 객체까지 모두 새로 복제해 원본과 완전히 분리합니다.
  - **`structuredClone(obj)`**: 브라우저와 Node.js 17+ 런타임이 전역(`globalThis.structuredClone`)으로 제공하는 깊은 복사 함수입니다. 단, 함수나 DOM 노드 등 직렬화 불가능한 값이 포함되면 `DataCloneError`가 발생합니다.

## 4. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 4-1. 원시 값 vs 참조 값 비교

- 파일: [`01-primitive-vs-reference.js`](./01-primitive-vs-reference.js)
- 실행: `node 07-primitive-and-reference/01-primitive-vs-reference.js`

```text
원시 값 a, b: 10 20
참조 값 user1, user2: 민수 민수
user1 === user2: true
objA === objB: false
Object.is(objA, objB): false
```

### 4-2. 얕은 복사 vs 깊은 복사

- 파일: [`02-shallow-vs-deep-copy.js`](./02-shallow-vs-deep-copy.js)
- 실행: `node 07-primitive-and-reference/02-shallow-vs-deep-copy.js`

```text
얕은 복사 후 original.name: 서연
얕은 복사 후 original.profile.role: backend
original.profile === shallow.profile: true
깊은 복사 후 original.profile.role: backend
깊은 복사 후 deep.profile.role: fullstack
original.profile === deep.profile: false
```

- `{ ...original }`로 얕은 복사한 뒤 `shallow.profile.role`을 변경하면 같은 주소를 공유하는 `original.profile.role`도 함께 변경됩니다.
- `structuredClone(original)`으로 깊은 복사한 `deep`은 중첩 객체까지 분리되어 원본에 영향을 주지 않습니다.

## 5. 실무(React)에서는 언제 중요한가?

- **React 상태 불변성과 리렌더링**: React의 `useState`, `useEffect` 의존성 배열, `React.memo`는 내부적으로 **`Object.is()`**를 사용해 이전 값과 새 값을 비교합니다.
- 기존 배열이나 객체를 직접 수정(`arr.push(...)`, `obj.name = ...`)해서 같은 참조를 넘기면 `Object.is(prev, next)`가 `true`가 되어 React가 변경을 감지하지 못하므로, 항상 새로운 참조를 만들어 업데이트해야 합니다.
