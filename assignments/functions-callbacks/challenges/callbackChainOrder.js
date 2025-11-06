function boilWater(callback) {
    // const totalTime = 0;

  console.log("Boiling water...");
  setTimeout(function() {
    console.log("Water boiled!");
    callback(serveNoodles);
  }, 2000);
}

function addNoodles(callback) {
  console.log("Adding noodles...");
  setTimeout(function() {
    console.log("Noodles cooked!");
    callback();
  }, 3000);
}

function serveNoodles() {
  console.log("Serving noodles 🍜");
}

boilWater(addNoodles);