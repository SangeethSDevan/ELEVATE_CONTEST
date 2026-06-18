//Q1
// const players = [
//   { name: "Aman", score: 320 },
//   { name: "Riya", score: 410 },
//   { name: "Kabir", score: 410 },
//   { name: "Arjun", score: 250 },
//   { name: "Sneha", score: 320 }
// ];
// const marks=[]
// let rank=1;
// players.forEach((player)=>{
//     marks.push(player.score)
// })
// marks.sort((a,b)=>b-a)
// const rank_list={}

// marks.forEach((mark)=>{
//     if(!rank_list[mark]){
//         rank_list[mark]=rank
//         rank++;
//     }
// })
// players.forEach((player)=>{
//     player.rank=rank_list[player.score]
// })
// console.log(players)

//Q2
// const branchStudents = {
//   CSE: ["Aman", "Riya"],
//   ECE: ["Kabir"],
//   ME: ["Arjun", "Sneha"]
// };
// const outObj={}
// const braches=Object.keys(branchStudents)
// braches.forEach((branch)=>{
//     if(branchStudents[branch]){
//         branchStudents[branch].forEach((name)=>{
//             outObj[name]=branch
//         })
//     }
// })
// console.log(outObj)

//Q3
// const cart = [
//   { name: "Laptop", price: 80000, qty: 1, category: "electronics" },
//   { name: "Mouse", price: 500, qty: 2, category: "electronics" },
//   { name: "Shoes", price: 3000, qty: 1, category: "fashion" }
// ];

// const coupons = {
//   electronics: 0.10,   // 10% off
//   fashion: 0.20        // 20% off
// };
// let total=0;

// cart.forEach((c)=>{
//     let total_amount=c.price*c.qty
//     const coupon=coupons[c.category]
//     total_amount-=total_amount*coupon
//     total+=total_amount
// })

// console.log(`Final amount: ${total}`)

//Q4
const orders = [
    "Laptop", "Mouse", "Laptop", "Keyboard",
    "Laptop", "Mouse", "Keyboard", "Mouse", "Monitor"
];
const freq = {}
orders.forEach((order) => {
    if (!freq[order]) {
        freq[order] = 1
    }
    freq[order]++
})

const counts = Object.values(freq).sort((a, b) => b - a);

//Q5
// const colleges = [
//   {
//     name: "MITS",
//     departments: [
//       { name: "CSE", students: [{ name: "A", cgpa: 8.2 }, { name: "B", cgpa: 9.1 }] },
//       { name: "ECE", students: [{ name: "C", cgpa: 7.5 }] }
//     ]
//   },
//   {
//     name: "NIT",
//     departments: [
//       { name: "ME", students: [{ name: "D", cgpa: 8.8 }, { name: "E", cgpa: 6.9 }] }
//     ]
//   }
// ];
// const flat_array=[]
// colleges.forEach((college)=>{
//     const departments=college.departments;
//     departments.forEach((department)=>{
//         const student_details=department.students
//         student_details.forEach((student)=>{
//         flat_array.push({
//             name:student.name,
//             cgpa:student.cgpa,
//             college:college.name,
//             dept:department.name
//         })
//     })
//     })
// })
// const ans=flat_array.filter((data)=>data.cgpa>8)
// console.log(ans)

//Q6
// function delay(ms,value){
//     return new Promise((resolve)=>setTimeout(()=>resolve(value),ms))
// }

// delay(1000,"done").then(console.log)

//Q7
// const fs=require("fs")

// function promisify(fn){
//     return function (op1,op2){
//         return new Promise((resolve=>fn(op1,op2,function(e,data){
//             if(e) return e;
//             resolve(data)
//         })))
//     }
// }
// const readFileP = promisify(fs.readFile);
// readFileP("a.txt", "utf-8").then(console.log);

//Q8
// function unreliableUpload(file) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() < 0.7) reject(new Error(`Upload failed: ${file}`));
//       else resolve(`Uploaded: ${file}`);
//     }, 500);
//   });
// }
// function retry(fn,attempts){
//   return new Promise(function (resolve, reject) {
//     let tries = 0;
//     function attempt() {
//       tries++;
//       fn()
//         .then(resolve)
//         .catch((err) => {
//           if (tries < attempts) attempt();
//           else reject(err);
//         });
//     }
//     attempt();
//   });
// }
// retry(() => unreliableUpload("resume.pdf"), 5)
//   .then(console.log)
//   .catch((err) => console.log("All attempts failed:", err.message));

const fs = require("fs/promises");

async function totalLength(files) {
    let total = 0;
    return new Promise(function (resolve, reject) {
        files.forEach(async (file) => {
            const data = await fs.readFile(file, "utf-8");
            total += data.length;
        });
        resolve(total)
    })
}

totalLength(["a.txt", "b.txt", "c.txt"]).then(console.log); // 0 ???