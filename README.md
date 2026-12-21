# JavaScript Deep Dive

JavaScript 언어 명세와 런타임 내부 동작 원리를 개념 문서와 실행 가능한 코드로 검증하는 학습 저장소입니다.

## 학습 목표

- JavaScript 엔진, 실행 컨텍스트, 메모리, 비동기 런타임의 내부 동작을 원리부터 설명할 수 있습니다.
- 예상 출력과 실제 실행 결과를 비교하며 언어와 런타임의 동작을 직접 검증합니다.
- 브라우저 환경과 Node.js 환경의 차이를 구분하고 실무의 비동기·성능 문제를 분석합니다.

## 실행 환경

- Node.js `>=22.0.0` (ESM 기본 설정: `package.json`의 `"type": "module"`)
- 별도 외부 의존성 없이 독립적인 `.js` 파일로 실행하는 것을 원칙으로 합니다.
- 브라우저 전용 예제(예: Web Worker, DOM 이벤트 루프 등)는 Node.js 예제와 구분해 실행 환경을 명시합니다.

```bash
node <예제-파일-경로.js>
```

## 학습 진행 방식

1. 개념 학습 및 이해도 확인
2. 코드 실행 결과 예측
3. 실습 코드 작성 및 실제 실행 결과 확인
4. 예상과 실제 결과 비교
5. 학습 문서 정리 및 `PROGRESS.md` 상태 갱신

> 진행 현황은 [PROGRESS.md](./PROGRESS.md)에서 관리합니다.

## 학습 목차

| 디렉터리 | 주제 |
| --- | --- |
| `01-engine-and-runtime/` | JavaScript 엔진과 런타임 (Engine & Runtime) |
| `02-execution-context/` | 실행 컨텍스트 (Execution Context) |
| `03-scope-and-closure/` | 스코프와 클로저 (Scope & Closure) |
| `04-hoisting/` | 호이스팅 (Hoisting) |
| `05-this-binding/` | `this` 바인딩 (`this` Binding) |
| `06-prototype-and-inheritance/` | 프로토타입과 상속 (Prototype & Inheritance) |
| `07-primitive-and-reference/` | 원시 값과 참조 값 (Primitive & Reference Values) |
| `08-memory-and-gc/` | 메모리 관리와 가비지 컬렉션 (Memory & Garbage Collection) |
| `09-call-stack/` | 콜 스택 (Call Stack) |
| `10-event-loop/` | 이벤트 루프 (Event Loop) |
| `11-task-and-microtask-queue/` | Task Queue와 Microtask Queue |
| `12-promise/` | Promise |
| `13-async-await/` | `async` / `await` |
| `14-asynchronous-programming/` | 비동기 처리 (Asynchronous Programming) |
| `15-web-worker/` | Web Worker |
| `16-module-system/` | 모듈 시스템 (Module System) |
| `17-iterator-and-generator/` | 이터레이터와 제너레이터 (Iterator & Generator) |
| `18-error-handling/` | 에러 처리 (Error Handling) |

목차는 학습 진행 과정에서 확장하거나 재구성할 수 있습니다.
