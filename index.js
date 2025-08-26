const express = require('express')
const app = express()
const port = 3000
const jpApi = require('./api.js')

app.get('/chat', (req, res) => {
	
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, '0.0.0.0', () => {
  console.log(`JPPVC backend listening on port ${port}`)
})
