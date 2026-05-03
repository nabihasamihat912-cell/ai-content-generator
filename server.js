const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const path = require('path')
const Groq = require('groq-sdk')

dotenv.config()

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.post('/generate', async (req, res) => {
  try {
    const { topic, platform, tone } = req.body

    const prompt = `Write a ${tone} social media post for ${platform} about: ${topic}. Include relevant hashtags at the end.`

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }]
    })

    res.json({ content: completion.choices[0].message.content })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({ error: error.message })
  }
})

app.listen(3000, () => console.log('Server running on port 3000'))