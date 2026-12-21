# 02. 실행 컨텍스트 (Execution Context)

## 1. 이것은 무엇인가?

**실행 컨텍스트(Execution Context)**는 JavaScript 엔진이 코드를 실행하기 위해 필요한 환경 정보(지역 변수, 매개변수, 함수 선언, `this`, 바깥 스코프 참조 등)를 모아 두는 작업 공간입니다.

- **전역 실행 컨텍스트 (Global Execution Context)**: 스크립트(또는 모듈)가 처음 실행될 때 1번 생성됩니다.
- **함수 실행 컨텍스트 (Function Execution Context)**: 함수가 **호출될 때마다** 새로 생성되고, 실행이 끝나면 사라집니다.

## 2. 왜 필요하고 어떻게 관리되는가?

JavaScript는 단일 콜 스택(Call Stack)에서 코드를 실행합니다. 여러 함수가 중첩되어 호출될 때 "지금 어느 함수의 변수를 보고 있는지", "현재 함수가 끝나면 어디로 돌아가야 하는지"를 추적하기 위해 실행 컨텍스트를 **콜 스택에 LIFO(후입선출) 구조로 쌓고 꺼냅니다**.

- 함수 호출 → 실행 컨텍스트를 스택 최상단에 `push`
- 함수 종료(`return`) → 스택 최상단에서 `pop`
- 초기 동기 코드가 모두 끝나면 **전역 실행 컨텍스트도 스택에서 `pop`**되어 콜 스택이 비게 됩니다.
- 이후 `setTimeout` 같은 비동기 콜백이 실행될 때는 빈 콜 스택 위에 콜백의 함수 실행 컨텍스트가 새로 올라옵니다. 다만 전역에 선언해 둔 변수가 저장된 **전역 환경(메모리)** 자체는 프로그램이 종료될 때까지 유지되므로 콜백에서도 전역 변수를 참조할 수 있습니다.

## 3. 생성 단계와 실행 단계

실행 컨텍스트가 만들어지면 엔진은 코드를 바로 한 줄씩 실행하지 않고 **2단계**로 처리합니다.

1. **생성 단계 (Creation Phase)**: 본문을 실행하기 전에 현재 컨텍스트 안의 변수·함수 선언을 먼저 등록합니다.
   - **함수 선언문**: 이름 등록 + 함수 본문 초기화까지 완료 (선언보다 위에서도 호출 가능)
   - **`var`**: 이름 등록 + `undefined`로 초기화
   - **`let`, `const`**: 이름만 등록하고 초기화는 하지 않음 → 선언 줄에 도달하기 전 구간(TDZ, Temporal Dead Zone)에서 접근하면 `ReferenceError` 발생
2. **실행 단계 (Execution Phase)**: 코드를 위에서 아래로 실행하며 실제 값을 대입하고 함수를 호출합니다.

## 4. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 4-1. 콜 스택 순서와 비동기 콜백 스택 확인

- 파일: [`01-call-stack-order.js`](./01-call-stack-order.js)
- 실행: `node 02-execution-context/01-call-stack-order.js`
- 확인 결과:
  - `console.trace("second 내부 스택")`에서 `[파일(전역) -> first -> second]` 순서로 스택이 쌓여 있음을 확인
  - `console.trace("setTimeout 콜백 스택")`에서는 전역·`first`·`second`가 이미 스택에서 빠져나가고 `Timeout._onTimeout`만 올라와 있지만, 전역 변수 `x`에는 여전히 접근 가능함을 확인

### 4-2. 생성 단계와 실행 단계 비교

- 파일: [`02-creation-and-execution-phase.js`](./02-creation-and-execution-phase.js)
- 실행: `node 02-execution-context/02-creation-and-execution-phase.js`

```text
함수 선언문 호출: 안녕하세요
var 선언 전: undefined
let 선언 전 에러: ReferenceError - Cannot access 'letValue' before initialization
var 선언 후: var 할당됨
let 선언 후: let 할당됨
```

- `letValue` 선언 전 에러가 `is not defined`가 아니라 `Cannot access 'letValue' before initialization`인 것은, **생성 단계에서 이름이 이미 등록되었지만 아직 초기화되지 않았음**을 보여줍니다.

## 5. 다른 주제와의 연결 및 실무 포인트

- **호이스팅(`04-hoisting`)**: 코드가 물리적으로 위로 끌어올려지는 것이 아니라, 실행 컨텍스트의 **생성 단계에서 선언이 먼저 등록되는 현상**입니다.
- **스코프와 클로저(`03-scope-and-closure`)**: 함수 실행 컨텍스트가 스택에서 사라진 뒤에도, 내부 함수가 바깥 환경을 참조하고 있으면 해당 변수 환경이 메모리에 유지됩니다.
- **실무 포인트**: `var` 대신 `let`/`const`를 쓰면 초기화 전 접근 시 조용히 `undefined`가 넘어가는 버그 대신 `ReferenceError`로 즉시 잡을 수 있습니다.
