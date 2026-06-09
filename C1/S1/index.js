//Q1
// const in_arr=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]]
// const out_arr=[]

// in_arr.forEach(function(min){
//     let sum=0;
//     min.forEach(function(value){
//         sum+=value;
//     })
//     if(sum<0){
//         sum=0;
//     }
//     out_arr.push(sum)
// })
// console.log(out_arr)

//Q2
// const in_arr=[10, 25, 8, 99, 67];

// let largest=-1,second_largest=-1;
// in_arr.forEach(function(value){
//     if(value>largest){
//         second_largest=largest;
//         largest=value;
//     }else if(value>second_largest){
//         second_largest=value
//     }
// })
// console.log(second_largest)