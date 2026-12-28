const child_process = require("child_process")

child_process.exec('python --version',(err,stdout,stderr)=>{
    if(err)
        console.log(err)
    else if (stderr)
        console.log(stderr)
    else
        console.log("Node version : ",stdout)
})