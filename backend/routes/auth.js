const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const router = express.Router()
const USERS_FILE = path.join(__dirname, '../users.json')

// Helper: read users from file
const getUsers = () => {
  if (!fs.existsSync(USERS_FILE)) return []
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'))
}

// Helper: save users to file
const saveUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2))
}

// REGISTER
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields required' })

  const users = getUsers()
  if (users.find(u => u.email === email))
    return res.status(400).json({ message: 'Email already registered' })

  const hashedPassword = await bcrypt.hash(password, 10)
  users.push({ id: Date.now().toString(), name, email, password: hashedPassword })
  saveUsers(users)

  res.status(201).json({ message: 'User registered successfully' })
})

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password)
    return res.status(400).json({ message: 'All fields required' })

  const users = getUsers()
  const user = users.find(u => u.email === email)
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' })

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

module.exports = router