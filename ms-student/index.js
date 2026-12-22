const express = require('express');
const app = express()
const port = 8888

app.get('/ms-student/api/health', (req, res) => {
 //res.send('UP')
 res.json({
    "status":"UP",
    "name":'ms-student',
    "version":1.50
 })
})

app.listen(port, () => {
  console.log(`microservice Student listening on Port ${port}`)
})
