const express = require("express");
const { resolve } = require("path");
const port = process.env.PORT || 3000
const app = express();

//3 callback
app.get('/callback',(req,res)=>{
    try{
        setTimeout(()=>{
        res.json({id: 'n01424240',name:'lynneth'}); 
    },1000)
    }
    catch(err)
    {
        res.status(500);
        res.send('error occured')
    }
})

//4 promieses
function mydata(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        resolve({id: 'n01424240',name:'lynneth'}); 
    },1000)
    })
}

app.get('/promise',(req,res)=>{
    mydata()
    .then(data => res.json(data))
    .catch(err=> res.send(error));
})

//5 rewrite with asyc await
app.get('/async', async (req,res)=>{
    try{
        const d = await mydata();
        res.json(d);
    }
    catch(err)
    {
        res.status(500)
        res.send('something went wrong')
    }
})

//6 read ile asynhronausly
const fs = require('fs').promises

app.get('/file', async (req,res)=>{
    try{
        const d = await fs.readFile("test.txt","utf8")
        res.send(d)
    }
    catch(err)
    {
        res.status(500);
        res.send('error couldnt read file');
    }
})

//7 helper simulateDelay(ms) function
function simulateDelay(ms)
{
    return new Promise(resolve=> setTimeout(resolve, ms))
}

app.get('/chain', async (req,res)=>{
    try{
        const steps = [];
        await Promise.resolve()
        .then(async ()=>{steps.push('logining in...')
            await simulateDelay(1000)
        })
        .then(async ()=>{steps.push('fetching data....')
            await simulateDelay(1000)
        })
        .then(async ()=>{steps.push('rendering page...')
            await simulateDelay(1000)
        })
        res.json({steps})
    }
    catch(err)
    {
        res.status(500)
        res.send('something went wrong')
    }
})

const startServ = ()=>{
    console.log('server is running!!');
}

app.listen(port,startServ);
