// defining showTime

function showTime(){
    const date = new Date();
    // console.log(date.getHours())
    // console.log(date.getMinutes())
    // console.log(date.getSeconds())
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let timestamp = `${hours}`.padStart(2, 0) + ":" + `${minutes}`.padStart(2, 0) + ":" + `${seconds}`.padStart(2, 0)
    console.log(timestamp);
    // console.log(date.toString().split(" ")[4]);
}
let count = 0;
const interval = setInterval(() => {
    count++;
    showTime();
  if(count === 10)
  {
    clearInterval(interval);
    console.log("Clock stopped ⏰");
  }
}, 1000);

    
    

// showTime();