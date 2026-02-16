// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
let obj = [
  { id: 1, name: "test1" },
  { id: 2, name: "test2" },
  { id: 3, name: "test3" },
  { id: 4, name: "test4" },
];


let arr = []
let a =obj.filter((item) =>  {

   return item.id > 2 
}
);
console.log(a)

let b = obj.reduce((arr , data) => {
    if(data.id > 2) {
        arr.push(data.name)
    }
    return arr
},[])
console.log('====================================');
console.log(b);
console.log('====================================');
// for(data of obj) {
//     if(data.id > 2) {
//         console.log('====================================');
//         console.log(data.name);
//         console.log('====================================');
//     }
// }