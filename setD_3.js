







// িনেচর employee list দওয়া আেছ: 
// const employees = [ 
// { name: "Hasan", age: 28, salary: 30000 }, 
// { name: "Rafi", age: 35, salary: 45000 }, 
// { name: "Mithu", age: 24, salary: 28000 }, 
// { name: "Salma", age: 30, salary: 50000 } 
// ]; 
// �
// �
//  একটি function িলখুন যা বর করেব সেবাচ্চ বতেনর employee-এর নাম এবং salary। 


const employees = [
    { name: "Hasan", age: 28, salary: 30000 },
    { name: "Rafi", age: 35, salary: 45000 },
    { name: "Mithu", age: 24, salary: 28000 },
    { name: "Salma", age: 30, salary: 80000 }
];




function BG(arr) {

    var max = arr[0].salary;
    
    for (let i = 0; i < arr.length; i++) {

        if (arr[i].salary > max) {

            max = arr[i].salary

            min = arr[i].name  
        
        }

        
    }

    console.log(max)
    console.log(min)

}

BG(employees)




