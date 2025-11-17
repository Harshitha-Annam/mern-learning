// function to find student with specified student id

function findStudent(students, studentId)
{
    const foundStudent = students.find(student => student.id === studentId);
    return foundStudent === undefined ? null : foundStudent;
}

// testing findStudent function
// testing findCourse function 

// console.log(findStudent([{
//   id: "S1",
//   name: "Asha",
//   completed: ["CS101"], // course ids already passed
//   walletBalance: 1500,  // number
//   scholarshipPct: 20    // number 0..100
// }, 
// {
//   id: "S2",
//   name: "Asha",
//   completed: ["CS102"], // course ids already passed
//   walletBalance: 1500,  // number
//   scholarshipPct: 20    // number 0..100
// }, 
// {
//   id: "S3",
//   name: "Asha",
//   completed: ["CS103"], // course ids already passed
//   walletBalance: 1500,  // number
//   scholarshipPct: 20    // number 0..100
// }], "S4"));


// function to find course with specified course id

function findCourse(courses, courseId)
{
    const foundCourse = courses.find(course => course.id === courseId);

    return foundCourse === undefined ? null : foundCourse;
}

// testing findCourse function 

// console.log(findCourse([{
//   id: "CS101",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: [] // array of course ids
// }, 
// {
//   id: "CS102",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: ["CS101"] // array of course ids
// }, 
// {
//   id: "CS103",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: [] // array of course ids
// }], "CS104"));

function hasPrerequisites(student, course)
{
    const coursePrerequisites = course.prerequisites;
    const completedCourses = student.completed;
    // let courseAllowed = true;
    for(let i = 0; i < coursePrerequisites.length; i++)
    {
        if(!completedCourses.find(courseId => courseId === coursePrerequisites[i]))
        {
            return false;
        }
    }
    return true;
}

// testing hasPrerequisites function

// console.log(hasPrerequisites({
//   id: "S1",
//   name: "Asha",
//   completed: ["CS101", "CS102"], // course ids already passed
//   walletBalance: 1500,  // number
//   scholarshipPct: 20    // number 0..100
// }, {
//   id: "CS102",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: ["CS101"] // array of course ids
// }))


function seatsRemaining(courseId, state, courses)
{
    const course = findCourse(courses, courseId);
    if(!course)
    {
        console.log(`Could not find course with id ${courseId} !`)
        return; 
    }

    const courseCapacity = course.capacity;

    const currentEnrollmentsCount = state.enrollments.reduce(function(count, curr) {
        return curr.courseId === courseId ? count+1 : count
    }, 0);

    return (courseCapacity - currentEnrollmentsCount) ;
}

// testing seats remaining function

// console.log(seatsRemaining("CS101",{
//   enrollments: [ { studentId: "S1", courseId: "CS101" }, { studentId: "S2", courseId: "CS101" } ],
//   waitlists: { CS201: ["S3", "S4"] }, // map courseId -> array of studentIds
//   ledger: [ { type: "ENROLL_OK", meta: { studentId: "S1", courseId: "CS201", fee: 630 } } ]
// }, [{
//   id: "CS101",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: [] // array of course ids
// }, 
// {
//   id: "CS102",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: ["CS101"] // array of course ids
// }, 
// {
//   id: "CS103",
//   title: "Intro to CS",
//   capacity: 2,
//   prerequisites: [] // array of course ids
// }] ))


function placeOnWaitlist(state, courseId, studentId)
{
//     {
//   enrollments: [ { studentId: "S1", courseId: "CS201" } ],
//   waitlists: { CS201: ["S3", "S4"] }, // map courseId -> array of studentIds
//   ledger: [ { type: "ENROLL_OK", meta: { studentId: "S1", courseId: "CS201", fee: 630 } } ]
// }
    const newWaitlists = {...state.waitlists};
    // console.log(newWaitlists);
    if(!newWaitlists[courseId])
    {
        newWaitlists[courseId] = [];
    }
    
    newWaitlists[courseId].push(studentId);
    // newWaitlists["CS201"].push("S1");
    const newState = {...state, waitlists: newWaitlists};
    // console.log("Old state", state);
    // console.log("New State", newState);
    return newState;

}

// testing placeOnWaitlist function

// placeOnWaitlist({
//   enrollments: [ { studentId: "S1", courseId: "CS201" } ],
//   waitlists: { CS201: ["S3", "S4"] }, // map courseId -> array of studentIds
//   ledger: [ { type: "ENROLL_OK", meta: { studentId: "S1", courseId: "CS201", fee: 630 } } ]
// }, "CS101", "S1");


function promoteFromWaitlist(state, courseId)
{
    const newWaitlists = {...state.waitlists};
    if(newWaitlists[courseId].length > 0)
    {
        const promotedStudentId = newWaitlists[courseId].shift(); 
    }
    else{
        const promotedStudentId = null;
    }
    const newState = {...state, waitlists:newWaitlists};

    return {state:newState, promotedStudentId:promotedStudentId};
}


function computeTuition(billing, student)
{
    const { feePerCourse, taxPct } = billing;
    const { scholarshipPct } = student;
    return (nCourses) => {
        const base = feePerCourse * nCourses * (1 - scholarshipPct / 100)
        const total = base * (1 + taxPct / 100);
        return Math.round(total);
    }
}

// console.log(computeTuition.prototype)
// console.log(computeTuition.__proto__)
// console.log(computeTuition.__proto__.__proto__)

function processPayment(student, amount)
{
  if(student.walletBalance >= amount)
  {
    const newStudent = {...student, walletBalance: student.walletBalance - amount};
    return { ok: true, student: newStudent };
  }
  else{
    return { ok: false, student };
  }
}


function enroll(state, studentId, courseId)
{
  const newEnrollments = [...state.enrollments, {studentId, courseId}];
  // newEnrollments.push();
  const newState = {...state, enrollments: newEnrollments};
  return newState;
}

function log(state, event)
{
  const newLedger = [...state.ledger];
  newLedger.push(event);
  const newState = {...state, ledger:newLedger};
  return newState;
}

function applyRequest(state, students, courses, billing, request)
{
  const { studentId, courseId } = request;
  const student = findStudent(students, studentId);
  const course = findCourse(courses, courseId);
  if(!student || !course)
  {
    state = log(state, {type: "REQUEST_INVALID", meta: {studentId, courseId}})
    return {state, students};
  }
  const prerequisitesCheck = hasPrerequisites(student, course);
  if(!prerequisitesCheck)
  {
    state = placeOnWaitlist(state, courseId, studentId);
    state = log(state, {type: "WAITLIST_PREREQ", meta: {studentId, courseId}})
    return {state, students};
  }
  const seats = seatsRemaining(courseId, state, courses);
  if(seats == 0)
  {
    state = placeOnWaitlist(state, courseId, studentId);
    state = log(state, {type: "WAITLIST_FULL", meta: {studentId, courseId}})
    return {state, students};
  }
  const compute = computeTuition(billing, student);
  const fee = compute(1);
  const processing = processPayment(student, fee);
  if(!processing.ok)
  {
    state = placeOnWaitlist(state, courseId, studentId);
    state = log(state, {type: "WAITLIST_FUNDS", meta: {studentId, courseId, fee}})
    return {state, students};

  }
  students.forEach((student) => {
    if(student.id === studentId)
    {
      student.walletBalance = processing.student.walletBalance;
    }
  })
  state = enroll(state, studentId, courseId);
  state = log(state, {type: "ENROLL_OK", meta: {studentId, courseId, fee}})
  return {state, students};
  
}


function runRegistration(state, students, courses, billing, batch)
{
  batch.forEach((obj) => {
    const result = applyRequest(state, students, courses, billing, obj);
    // console.log(result);
    state = result.state;
    students = result.students;
  })
  courses.forEach(course => {
    while(seatsRemaining(course.id, state, courses) > 0  && state?.waitlists[course.id]?.length > 0)
    {
      const isPromoted = promoteFromWaitlist(state, course.id);
      if(!isPromoted.promotedStudentId)
      {
        break;
      }
      state = isPromoted.state;
      const student = findStudent(students, isPromoted.promotedStudentId)
      const computedFee = computeTuition(billing, student);
      const processed = processPayment(student, computedFee);
      if(!processed.ok)
      {
        state = log(state, {type: "PROMOTION_FAIL_FUNDS", meta: {studentId, courseId, fee}})
  
        // console.log("PROMOTION_FAIL_FUNDS");
        break;
      }
      state = enroll(state, student.id, course.id);
      state = log(state, {type: "PROMOTION_OK", meta: {studentId, courseId, fee}})

      // console.log("PROMOTION_OK");
      

    }
  })
  return {state, students};
}


const batch = [
  { studentId: "S1", courseId: "CS201" },
  { studentId: "S2", courseId: "CS101" },
  { studentId: "S3", courseId: "CS201" }
];

const courses = [
  {
  id: "CS101",
  title: "Intro to CS",
  capacity: 2,
  prerequisites: [] // array of course ids
},
{
  id: "CS201",
  title: "Intro to CS",
  capacity: 2,
  prerequisites: [] // array of course ids
}
]

const students = [
  {
  id: "S1",
  name: "Asha",
  completed: ["CS101"], // course ids already passed
  walletBalance: 1500,  // number
  scholarshipPct: 20    // number 0..100
},
{
  id: "S2",
  name: "Noone",
  completed: ["CS101"], // course ids already passed
  walletBalance: 1500,  // number
  scholarshipPct: 20    // number 0..100
},
{
  id: "S3",
  name: "Riya",
  completed: ["CS101"], // course ids already passed
  walletBalance: 1500,  // number
  scholarshipPct: 20    // number 0..100
}
];
const billing = {
  feePerCourse: 600, // number
  taxPct: 5          // number 0..100
};
const state = {
  enrollments: [ { studentId: "S1", courseId: "CS201" } ],
  waitlists: { CS201: ["S3", "S4"] }, // map courseId -> array of studentIds
  ledger: [ { type: "ENROLL_OK", meta: { studentId: "S1", courseId: "CS201", fee: 630 } } ]
};

console.log(runRegistration(state, students, courses, billing, batch))
