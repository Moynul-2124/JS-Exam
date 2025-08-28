




// D2. িনেচর product list দওয়া আেছ: 
// const products = [ 
// { name: "Laptop", price: 85000 }, 
// { name: "Mobile", price: 25000 }, 
// { name: "Headphone", price: 3000 }, 
// { name: "Monitor", price: 15000 } 
// ]; 
// �
// �
//  একটি function িলখুন যা ১০,০০০ টাকার বিশ দােমর product গুেলা নতুন array-এ রেখ print করেব।



const products = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 25000 },
    { name: "Headphone", price: 3000 },
    { name: "Monitor", price: 15000 }
];



function BG(arr) {
    var new1 = [];
    for (let i = 0; i < arr.length; i++)

        
    {


        if (arr[i].price > 10000)

            new1.push(arr[i])

    

    }

    console.log(new1)

}
BG(products)



