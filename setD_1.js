



// D1. িনেচর student list দওয়া আেছ: 
// const students = [ 
// { name: "Raton", marks: 75 }, 
// { name: "Sakib", marks: 88 }, 
// { name: "Nadim", marks: 92 }, 
// { name: "Mehedi", marks: 65 } 
// ]; 
// �
// �
//  একটি function িলখুন যা বর করেব কার marks সবেচেয় বিশ, এবং সই student-এর নাম ও marks print



const students = [
    { name: "Raton", marks: 85 },
    { name: "Sakib", marks: 88 },
    { name: "Nadim", marks: 92 },
    { name: "Mehedi", marks: 65 }
];



var max = students[0].marks;



for (let i = 0; i < students.length; i++) {

    if (students[i].marks > max)

        max = students[i].marks
        min = students[i].name


    


}

console.log(max)
console.log(min)