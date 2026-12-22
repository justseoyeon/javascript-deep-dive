const timer = {
  name: "카운트다운",
  startWithRegular() {
    setTimeout(function () {
      // 일반 함수 콜백은 호출 시점의 this를 새로 결정해 timer를 잃어버림
      console.log("일반 함수 콜백 this.name:", this?.name); // this가 timer임. 
      console.log(this)
    }, 0);
  },
  startWithArrow() {
    setTimeout(() => {
      // 화살표 함수는 선언된 바깥 메서드(startWithArrow)의 this(timer)를 그대로 사용함
      console.log("화살표 함수 콜백 this.name:", this?.name);
    }, 0);
  },
};

timer.startWithRegular();
timer.startWithArrow();
