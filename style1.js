// console.log("gautam");
/*for loop*/
let num=[1,2,3,5,6,4]
for (i=0;i<=6;i++){

console.log (num[i])
}
// for each loop
num.forEach(element => {
  console.log(element * element)  
});


//for in loop
  for (let i in num){
console.log(num[i])
  }

//for of loop


for (let i of num){
    console.log(num[i])
}
// map method
let arr=[12,13,14]
 console.log(arr);
 let b=arr.map((value)=>{
        console.log(value)
    return  value+1
    })
    console.log(b)
let a= arr.map((value, index, array )=>{
    console.log(value,index, array)
    return value + index
});
console.log(a)
// filter method
let arr2=[4,5,6,12,13,14]
 let a2= arr2.filter((value)=>{
    return value<10
})
console.log(a2)


//reduce method
let arr3=[1,2,3,4,5]
let newarr3=arr3.reduce((h1, h2)=>{
    return h1+h2
})
console.log(newarr3)







