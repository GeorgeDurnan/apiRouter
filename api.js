const express = require("express")
const {quotes} = require("./data.js")
const apiRouter = express.Router()

apiRouter.get("/quotes/random", (req, res, next)=>{
    const qLength = quotes.length
    const rando = Math.floor(Math.random()*qLength)
    const quote = quotes[rando].quote
    res.send({quote: quote })
})
apiRouter.get("/quotes", (req, res, next)=>{
    res.send(quotes)
})
apiRouter.post("/quotes", (req, res, next)=>{
    const newQuote = req.body
    if("quote" in newQuote && "person" in newQuote){
        quotes.push(newQuote)
        res.status(201).send(newQuote)
    }else{
        res.status(400).send("bad request")
    }
})



module.exports = apiRouter