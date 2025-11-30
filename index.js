import express from 'express'
import bootstrap from './src/app.controller.js'

const app = express()
const portNum= 5200;






bootstrap(app,express)

















app.listen(portNum,()=>{
    console.log(`server is running on ${portNum}`);
    
})

