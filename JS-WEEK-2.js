 let lois = 20
 let bestie = 21

 if(lois == bestie){
   console.log('marry')
}else if(lois > bestie){
        console.log('its never true')
 }else if(lois <= bestie){
        console.log('yaaay')
 }else{
     console.log('unless we see our parent')
 }

 let names =["lois","kojo","kwame"]

 for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
 }





 let ticket = false
 let member = false

 if (ticket || member){
  console.log("welcome to the event")
 }else{
     console.log("access denied")
 }


// let premium = false
// let price = 50
// let coupon = false

// if (premium || price >= 50 && coupon){
//         console.log('free shipping')
// }else{
//     console.log("pay in full")
// }


//A website requires a strong password that is at least 8 characters long. If the password is too short, the user must enter a longer password.


//  let password = '12345678'


// if (password.length >= 8){
//   console.log('strong password')
// }else if(){
//     console.log("password is too short")
// }




 
// A teacher wants to grade students based on their exam scores. The grading system follows these rules:

// 90 and above → Grade A
// 80 to 89 → Grade B
// 70 to 79 → Grade C
// 60 to 69 → Grade D
// Below 60 → Grade F
// Write an if-else if-else statement that takes a student's score as input and prints their grade.


// let driver = 18

// switch(driver){
// case 10:
// console.log("juvinile")
//     break
//     case 25:
//         console.log("can go")
//         break
//         default:
//         console.log("cell")
// }





// Life Example: Counting Steps While Climbing Stairs
// Imagine you are climbing a 400-step staircase. You start at the first step (i = 0), and with each step (i++), you move closer to the top. When you reach the 400th step, you stop because the condition i < 400 is no longer true.

// Loop breakdown in this scenario:

// Initialization (i = 0) → You start at the bottom step (Step 0).
// Condition (i < 400) → As long as you haven't reached Step 400, keep climbing.
// Increment (i++) → Take one step at a time.
// Execution (console.log(i)) → Announce the step number as you climb.


for (i= 0; i<400; i++){
    console.log(i)
  }