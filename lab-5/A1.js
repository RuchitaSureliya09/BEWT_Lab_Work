// 1.	Write a Node.js program using child_process.exec() to run the shell command to check the current version of node.

const child_process = require("child_process")

child_process.exec('python --version',(err,stdout,stderr)=>{
    if(err)
        console.log(err)
    else if (stderr)
        console.log(stderr)
    else
        console.log("Node version : ",stdout)
})