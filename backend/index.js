const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)

// Protected test route
const verifyJWT = require('./middleware/verifyJWT')
app.get('/protected', verifyJWT, (req, res) => {
  res.json({ message: 'You have access!', user: req.user })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))