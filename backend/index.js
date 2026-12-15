const express = require ('express')
cors = require('cors')

const app =express()
app.use(cors())
app.use(express.json())

//test route, to check whether the server is alive

app.get('/api/health', (req,res) => {
    res.json({ status: 'ok'})
})

const PORT = 3001
app.listen (PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})