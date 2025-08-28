



// একটি object এর মেধ্য একািধক student থাকেব। সখান থেক সবেচেয় বিশ marks পাওয়া student বর 
// করুন। 




const students = [{ name: "afrin", marks: 64 }, { name: "frin", marks: 68 }, { name: "rin", marks: 94 }, { name: "arn", marks: 34 }];
var max = students[0].marks;



for (let i = 0; i < students.length; i++) {

    if (students[i].marks > max)

        max = students[i].marks


}

console.log(max)



