const express = require('express');
const app = express()
const port = 8890

app.get('/ms-student/api/health', (req, res) => {
  res.json({
    "status": "UP",
    "name":"ms-student",
    "version":1.50
  })
})

app.listen(port, () => {
  console.log(`Microservice Student  Listening On Port ${port}`)
})