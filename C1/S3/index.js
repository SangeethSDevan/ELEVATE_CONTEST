const fs=require("fs")

//Q1
// fs.readFile("users.json","utf-8",function(err,data){
//     if(err){
//         console.error(err)
//     }
//     const json_data=JSON.parse(data)
//     json_data.forEach(function(data){
//         fs.appendFile("emails.txt",`${data.email}\n`,(err)=>{
//             if(err){
//                 console.error(err)
//             }
//         })
//     })
// })

//Q2
// const marks=[]
// fs.readFile("marks.json","utf-8",(e,data)=>{
//     if(e){
//         return console.error(e)
//     }
//     const json_data=JSON.parse(data)
//     json_data.forEach(function(data){
//         marks.push(data.marks)
//     })

//     let max=-1,min=999;
//     let sum=0
//     marks.forEach(function(mark){
//         if(mark>max){
//             max=mark
//         }else if(mark<max){
//             min=mark
//         }
//         sum+=mark
//     })
//     fs.writeFile("report.txt",`Highest: ${max}\nLowest: ${min}\nAverage: ${sum/marks.length}`,function(e){
//         if(e) return e;
//     })
// })

//Q3
// fs.readFile("events.txt","utf-8",function(e,data){
//     const events=data.split("\r\n")
//     const notification_stat={}
//     events.forEach(function(event){
//         if(!notification_stat[event]){
//             notification_stat[event]=1;
//         }else{
//             notification_stat[event]++;
//         }
//     })
//     const event_keys=Object.keys(notification_stat)
//     event_keys.forEach(function(data){
//         fs.appendFile("analysis.txt",`${data} : ${notification_stat[data]}\n`,function(e){
//             if(e){
//                 console.error(e)
//             }
//         })
//     })
// })

//Q4
// fs.readFile("message.txt","utf-8",function(e,data){
//     if(e){
//         return console.error(e)
//     }
//     const upper_case=data.toUpperCase()
//     fs.writeFile("uppercase.txt",upper_case,function(e){
//         if(e) return console.error(e)
//         fs.readFile("uppercase.txt","utf-8",function(e,data){
//             if(e) return console.error(e)
//             const words=data.split(" ")
//             fs.writeFile("summary.txt",`Total words: ${words.length}`,function(e){
//                 if(e) return console.error(e)
//             })
//         })
//     })
// })


//Q5
fs.readFile("student.json","utf-8",function(e,data){
    const json_data=JSON.parse(data)
    fs.readFile("marks_copy.json","utf-8",function(e,data){
        const json_mark_data=JSON.parse(data)

        json_data.forEach(function(data){
            json_mark_data.forEach(function(mark_data){
                if(data.id==mark_data.id){
                    fs.appendFile("report.txt",`${data.name} - ${mark_data.marks}\n`,function(e){
                        if(e) return console.error(e)
                    })
                }
            })
        })
    })
})