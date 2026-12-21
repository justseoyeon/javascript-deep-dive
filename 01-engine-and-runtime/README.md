# 01. JavaScript 엔진과 런타임 (Engine & Runtime)

## 1. 이것은 무엇인가?

- **JavaScript 엔진 (JavaScript Engine)**: ECMAScript 표준에 따라 JavaScript 코드를 해석하고 실행하는 핵심 프로그램입니다. 대표적으로 V8(Chrome, Node.js), SpiderMonkey(Firefox), JavaScriptCore(Safari)가 있습니다.
- **JavaScript 런타임 (JavaScript Runtime)**: JavaScript 엔진을 내부에 포함하고, 실제 환경(브라우저, Node.js 등)에서 동작하는 데 필요한 **호스트 API**와 **이벤트 루프(Event Loop) · 큐(Queue)**를 함께 제공하는 전체 실행 환경입니다.

> 엔진과 런타임은 별개의 집합이 아니라 **런타임 내부에 엔진이 포함된 구조**입니다.

```text
JavaScript 런타임 (브라우저 / Node.js)
├── JavaScript 엔진 (예: V8)
│   ├── 파서 / 인터프리터 / JIT 컴파일러
│   ├── 콜 스택 (Call Stack)
│   ├── 메모리 힙 (Memory Heap) & 가비지 컬렉터 (GC)
│   └── ECMAScript 표준 내장 객체 (Object, Array, Map, Set, Promise 등)
├── 호스트 API
│   ├── 브라우저: window, document(DOM), fetch, setTimeout, localStorage 등
│   └── Node.js: process, fs, http, Buffer, setTimeout 등
└── 이벤트 루프 & 큐 (비동기 작업 스케줄링)
```

## 2. 왜 구분해서 이해해야 하는가?

- **같은 엔진을 써도 실행 환경에 따라 사용할 수 있는 API가 다릅니다.** Chrome과 Node.js는 둘 다 V8 엔진을 사용하지만, 브라우저 런타임에는 `window`·`document`가 있고 Node.js 런타임에는 `process`·`fs`가 있습니다.
- **엔진의 책임과 런타임의 책임을 구분해야 비동기 동작을 정확히 이해할 수 있습니다.** 콜 스택과 `Promise` 같은 언어 표준은 엔진 영역이고, `setTimeout`·네트워크 I/O·이벤트 루프 스케줄링은 런타임이 함께 처리합니다.

## 3. 엔진 내부의 코드 실행 흐름 (V8 기준)

현대 JavaScript 엔진은 단순 인터프리터가 아니라 **인터프리터 + JIT(Just-In-Time) 컴파일러** 방식으로 동작합니다.

1. **파싱 (Parsing)**: 실행 전에 전체 소스 코드의 문법을 검사하고 추상 구문 트리(AST)를 생성합니다. 문법 오류가 있으면 코드가 한 줄도 실행되지 않고 `SyntaxError`가 발생합니다.
2. **바이트코드 실행 (Ignition 인터프리터)**: AST를 바이트코드로 변환해 빠르게 실행을 시작합니다.
3. **최적화 컴파일 (TurboFan JIT)**: 반복적으로 자주 호출되는 함수(Hot code)의 타입 패턴을 수집해 최적화된 기계어로 컴파일합니다. 가정했던 타입이 깨지면 다시 바이트코드로 돌아갑니다(역최적화, Deoptimization).

## 4. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5` (ESM)

### 4-1. 엔진 표준 API vs 런타임 호스트 API

- 파일: [`01-engine-vs-runtime.js`](./01-engine-vs-runtime.js)
- 실행: `node 01-engine-and-runtime/01-engine-vs-runtime.js`

```text
Array.prototype.map: function
Promise: function
setTimeout: function
process: object
window: undefined
document: undefined
globalThis === global: true
globalThis === window: false
```

- `Array.prototype.map`, `Promise`는 ECMAScript 표준이므로 모든 런타임에 존재합니다.
- `setTimeout`은 호스트 API이지만 브라우저와 Node.js 양쪽 런타임이 모두 제공합니다.
- `process`는 Node.js 전용, `window`·`document`는 브라우저 전용입니다. (`typeof`는 선언되지 않은 식별자에도 `ReferenceError` 없이 `"undefined"`를 반환)
- `globalThis`(ES2020)는 환경에 관계없이 전역 객체를 가리키는 표준 식별자입니다.

### 4-2. 파싱 단계 에러 vs 실행 시점(런타임) 에러

- 파일: [`02-runtime-error.js`](./02-runtime-error.js), [`03-syntax-error.js`](./03-syntax-error.js)
- 실행 결과 비교:
  - `02-runtime-error.js`: 파싱을 통과하므로 첫 줄 `"시작"`이 출력된 뒤, 3번째 줄에서 `ReferenceError: notDefinedVariable is not defined` 발생
  - `03-syntax-error.js`: 실행 전 파싱 단계에서 `SyntaxError: Unexpected token ';'`가 발생하므로 첫 줄 `"시작"`조차 출력되지 않음

## 5. 실무에서는 언제 중요한가?

- **SSR(Next.js 등) 환경 에러 대응**: 서버(Node.js 런타임)에서 렌더링되는 코드가 `window`, `document`, `localStorage` 같은 브라우저 전용 API에 직접 접근하면 `ReferenceError`가 발생합니다. 실행 환경을 구분하거나 `typeof window !== "undefined"` / 클라이언트 훅(`useEffect`)으로 분리해야 합니다.
- **런타임 간 공통 코드 작성**: 라이브러리나 유틸리티가 브라우저와 Node.js 모두에서 동작해야 할 때 `window`나 `global` 대신 `globalThis`를 사용합니다.
- **초기 파싱 실패와 런타임 예외 구분**: 번들 코드에 문법 오류가 섞이면 해당 모듈 전체가 실행되지 않지만, 런타임 에러는 해당 지점 이전 코드까지는 실행됩니다.
