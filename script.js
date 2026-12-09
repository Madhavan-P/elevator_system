let liftCurrectFloor = 0;
let currentDirection = "up";
let liftStatus = "stop";
let floorButtonClick = (currentFloor, goingDirection, id, floorButton) => {
  let Operation = document.getElementById(id);

  // lift inner
  let innerLift = document.getElementById("innerLift");
  console.log(innerLift);

  // button
  let fb = document.getElementById(floorButton);
  console.log(fb);

  if (
    currentDirection === goingDirection &&
    currentFloor === liftCurrectFloor
  ) {
    let btn = document.getElementById(floorButton);
    btn.classList.remove("activeButton");
    console.log("Lift Opening");
    Operation.classList.add("floorOpen");

    // waiting timmer

    let waitingTimer = 5;

    // set Timer for 1 second
    let timer = setInterval(() => {
      waitingTimer--;
      console.log(waitingTimer);
      if (waitingTimer < 0) {
        console.log("Door is going to close");
        Operation.classList.remove("floorOpen");
        clearInterval(timer);
      }
    }, 1000);
  } else {
    console.log("Please wait Lift will come");
    if (
      liftStatus === "stop" &&
      (currentDirection === goingDirection || liftCurrectFloor < currentFloor)
    ) {
      // innerLift.scrollTop();
      // if (currentFloor === 4) {
      let height0 = document.getElementById("f0Height");
      console.log(height0);
      console.log("g - : ", height0.scrollHeight);
      let height1 = document.getElementById("f1Height");
      console.log(height1);
      console.log("1 - : ", height1.scrollHeight);
      let height2 = document.getElementById("f2Height");
      console.log(height2);
      console.log("2 - : ", height2.scrollHeight);
      let height3 = document.getElementById("f3Height");
      console.log(height3);
      console.log("3 - : ", height3.scrollHeight);
      let height4 = document.getElementById("f4Height");
      console.log(height4);
      console.log("4 - : ", height4.scrollHeight);

      // }
    }
  }
};

function liftButtonClick(currentFloor, goingDirection, id, floorButton) {
  let b = document.getElementById(floorButton);
  console.log(b);
  b.classList.add("activeButton");
  console.log(b);
  console.log("Lift Operation started");
  let delayer = setTimeout(() => {
    // console.log("Button Clicked after one second");
    floorButtonClick(currentFloor, goingDirection, id, floorButton);
  }, 1000);
}
