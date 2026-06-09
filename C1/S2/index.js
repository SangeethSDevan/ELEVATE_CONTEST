//Q1
// const in_arr=[
//   { user: "A", amount: 100 },
//   { user: "B", amount: 200 },
//   { user: "A", amount: 50 }
// ]
// const out_obj={};
// in_arr.forEach(function(data){
//     if(!out_obj[data.user]){
//         out_obj[data.user]=data.amount
//     }else{
//         out_obj[data.user]+=data.amount
//     }
// })
// console.log(out_obj)


//Q2
// const in_arr=[
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" }
// ]
// const out_obj={}
// in_arr.forEach(function(data){
//     out_obj[data.id]=data.name
// })
// console.log(out_obj)


//Q3
// const in_obj={ a: 0, b: null, c: "hello", d: undefined, e: 5 }
// const out_obj={}

// const keys=Object.keys(in_obj)
// keys.forEach(function(key){
//     if(in_obj[key]){
//         out_obj[key]=in_obj[key]
//     }
// })
// console.log(out_obj)


//Q4
// const roles={ admin:["read","write"], user:["read"], staff: ["write"]}
// const checkRole="user"
// const action="write"

// const allowed_roles=roles[checkRole]
// let has_access=false
// allowed_roles.forEach(function(role){
//     if(role===action){
//         has_access=true;
//     }
// })
// console.log(has_access)


//Q5
// const in_obj=[
//   { id: 1, category: "electronics", price: 100 },
//   { id: 2, category: "clothes", price: 50 },
//   { id: 3, category: "electronics", price: 200 }
// ]
// const out_obj={}
// in_obj.forEach(function(data){
//     if(!out_obj[data.category]){
//         out_obj[data.category]=data.price
//     }else{
//         out_obj[data.category]+=data.price
//     }
// })
// console.log(out_obj)

//Q7
// const in_obj={
//   en: { hello: "Hello", bye: "Goodbye" },
//   fr: { hello: "Bonjour", bye: "Au revoir" },
//   es: { hello: "Hola" }
// }
// const out_obj={}
// const languages=Object.keys(in_obj)

// const words=[]
// languages.forEach(function(lan){
//     const data=in_obj[lan]
//     const sub=Object.keys(data)
//     sub.forEach(function(word){
//         if(!words.includes(word)){
//             words.push(word)
//         }
//     })
// })
// words.forEach(function(word){
//     languages.forEach(function(language){
//         if(in_obj[language][word] && out_obj[word][language]){
//             out_obj[word][language]=in_obj[language][word]
//         }
//     })
// })
// console.log(out_obj)

//Q8
// const in_arr=[
//   { id: 1, category: "fruit" },
//   { id: 2, category: "veggie" },
//   { id: 3, category: "fruit" }
// ]
// const out_obj={}
// in_arr.forEach(function(data){
//     if(!out_obj[data.category]){
//         out_obj[data.category]=[data.id]
//     }else{
//         out_obj[data.category]=[...out_obj[data.category],data.id]
//     }
// })
// console.log(out_obj)


// Q10
// const in_obj={ a: [1, [2, [3]]], b: [4, [5]] }
// const out_obj={}

// const keys=Object.keys(in_obj)
// keys.forEach(function(key){
//     out_obj[key]=in_obj[key].flat(in_obj[key].length)
// })
// console.log(out_obj)

//Q11
const in_obj={ fruits: ["apple","apple","banana"], drinks: ["apple","tea"] }
const counter_stat={}
const category=Object.keys(in_obj)
category.forEach(function(data){
    const item_arry=in_obj[data]
    item_arry.forEach(function(item){
        if(!counter_stat[item]){
            counter_stat[item]=1;
        }else{
            counter_stat[item]++;
        }
    })
})
let max_count=0;
let max_item;
const items=Object.keys(counter_stat)
items.forEach(function(item){
    if(counter_stat[item]>max_count){
        max_count=counter_stat[item]
        max_item=item
    }
})
console.log(max_item)