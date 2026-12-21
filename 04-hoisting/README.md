# 04. 호이스팅 (Hoisting)

## 1. 이것은 무엇인가?

**호이스팅(Hoisting)**은 변수와 함수 선언이 해당 스코프의 최상단으로 끌어올려진 것처럼 동작하는 현상을 말합니다.

실제로 코드가 물리적으로 이동하는 것이 아니라, **실행 컨텍스트의 생성 단계(Creation Phase)에서 선언이 먼저 등록되기 때문에** 발생합니다.

## 2. 선언 방식별 호이스팅 동작 차이

| 선언 방식 | 생성 단계 동작 | 선언 전 접근 시 결과 |
| --- | --- | --- |
| 함수 선언문 (`function fn() {}`) | 이름 등록 + 함수 본문 초기화 | 정상 호출 가능 |
| `var` 변수 / `var` 함수 표현식 | 이름 등록 + `undefined` 초기화 | 변수 접근 시 `undefined`, 함수 호출 시 `TypeError` |
| `let`, `const` (화살표 함수 포함) | 이름만 등록 (초기화 안 됨, TDZ) | `ReferenceError` (`Cannot access ... before initialization`) |

> **`let`과 `const`도 호이스팅됩니다.** 다만 초기화되지 않은 상태(TDZ, Temporal Dead Zone)에 놓이기 때문에 선언 줄에 도달하기 전 접근을 막아 주는 것입니다.

## 3. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 3-1. 함수 선언문 vs 함수 표현식 호이스팅

- 파일: [`01-function-hoisting.js`](./01-function-hoisting.js)
- 실행: `node 04-hoisting/01-function-hoisting.js`

```text
함수 선언문: 선언 전 호출 가능
var 함수 표현식: TypeError - varFn is not a function
const 화살표 함수: ReferenceError - Cannot access 'constFn' before initialization
```

- `varFn`은 `undefined`로 초기화되어 `undefined()`를 호출한 셈이 되므로 `TypeError`가 발생합니다.
- `constFn`은 TDZ에 있으므로 `ReferenceError`가 발생합니다.

### 3-2. TDZ와 섀도잉(Shadowing)

- 파일: [`02-tdz-shadowing.js`](./02-tdz-shadowing.js)
- 실행: `node 04-hoisting/02-tdz-shadowing.js`

```text
블록 내 선언 전 접근: ReferenceError - Cannot access 'x' before initialization
블록 내 선언 후 접근: 안쪽
블록 밖 접근: 바깥
```

- 만약 블록 안의 `let x`가 호이스팅되지 않았다면 `console.log(x)`는 바깥의 `"바깥"`을 출력했을 것입니다.
- 블록 생성 단계에서 안쪽 `x`가 이미 등록되어 TDZ에 들어가기 때문에 `ReferenceError`가 발생합니다.

## 4. 실무에서는 언제 중요한가?

- **예측 가능한 코드 작성**: `var` 대신 `const`/`let`을 사용하면 선언 전 접근이 `undefined`로 조용히 넘어가지 않고 즉시 `ReferenceError`로 드러나 디버깅이 쉬워집니다.
- **함수 표현식과 호출 순서**: React 컴포넌트나 유틸리티 모듈에서 `const fn = () => {}` 형태로 작성한 함수는 반드시 선언 이후에 호출해야 합니다.
