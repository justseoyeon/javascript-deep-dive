// var는 블록 스코프가 없어 반복문 전체가 하나의 i를 공유함
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var i:", i);
  }, 0);
}

// let은 반복마다 새 블록 스코프(새 j)가 생성되어 콜백마다 각자의 값을 캡처함
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("let j:", j);
  }, 0);
}
