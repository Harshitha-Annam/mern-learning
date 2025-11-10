// const course = {
//     courseName : "MERN + DSA",
//     write : () => {
//         this.abandon = "abandon";
//         console.log("inside writearrow function in course object:", this);
        
//     }
// }

// console.log("Global scope:", this);

// course.write();
// const writeOutside = course.write;
// writeOutside();


// let a = () => {
//     let obj = {
//         name: "Harsha",
//         greet:() => {setTimeout(() => {
//             this.name;
//             console.log(this)
//         })},
//     }
//     return obj.greet; 
// }

// let f = a();
// f();


let b = () => {
    console.log(this);
}
let c = function(){
    console.log(this);
}

let obj = {
    name: "Harsha",
    greet: function() {
        // setTimeout(() => {
        //     console.log(this)
        // }, 0);
        // setTimeout(c, 0);
        c();
    }
}

obj.greet();