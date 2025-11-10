// global arrays

// Array of driver objects
const DRIVERS = [
  { id: "D001", name: "Arjun", available: true },
  { id: "D002", name: "Meera", available: true },
  { id: "D003", name: "Rahul", available: false }
];

// Array of rider objects
const RIDERS = [
  { id: "R001", name: "Sundeeep", walletBalance: 1000 },
  { id: "R002", name: "Keerthi", walletBalance: 200 }
];

// Empty array to store ride objects
let RIDES = [];

//defining matchDriver function

function matchDriver(DRIVERS)
{
    for(let driver of DRIVERS)
    {
        if(driver.available === true)
        {
            return driver;
        }
    }
    return null;
}

// defining calculateFare function

function calculateFare(distance, ratePerKm)
{
    return distance * ratePerKm;
}

// defining function for processing payment

function processPayment(rider, fare)
{
    if(rider.walletBalance >= fare)
    {
        rider.walletBalance -= fare;
        return rider;
    }
    return null;
}

// defining createRide function
function createRide(rider, driver, distance, fare, status="CONFIRMED")
{
    const idx = RIDES.length+1;
    const ride = {};
    ride.rideId = `${idx}`.padStart(3, 0);
    ride.riderId = rider.id;
    ride.driverId = driver.id;
    ride.distance = distance;
    ride.fare = fare;
    ride.status = status;

    return ride;


}

// defining saveRide function 

function saveRide(rides, ride, driver)
{
    rides.push(ride);
    driver.available = false;
    return {rides, driver};
}

// defining main requestRide function


function requestRide(riderId, distance)
{
    // console.log('Entered');
    const rider = RIDERS.filter(el => el.id === riderId)[0];
    // console.log(rider);
    let driver = matchDriver(DRIVERS); // match available dirver
    // console.log(driver)
    if(driver === null)
    {
        console.log("No Drivers Available");
        return;  // error - no dirvers are available
    }
    // console.log(driver);
    let totalFare = calculateFare(distance, 20); // calculate total fare for the ride
    // console.log(totalFare);
    let processed = processPayment(rider, totalFare); // processing payment
    // console.log(processed);
    if(processed === null)
    {
        console.log("Insufficient funds!");
        return; // error while processing payment
    }

    let ride = createRide(rider, driver, distance, totalFare); // creating a new ride object - confirming ride

    let savedRide = saveRide(RIDES, ride, driver);

    console.log("Ride Confirmed: ", ride);

    console.log("Updated Rider: ", processed);

    console.log("Updated driver: ", savedRide.driver);
    // console.log(RIDES);
    // console.log(RIDERS);
    // console.log(DRIVERS);

}


requestRide("R001", 10);
requestRide("R001", 10);
requestRide("R001", 10);
requestRide("R001", 10);

