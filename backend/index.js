require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");

// Create Backend Instance
const app = express();

app.use(express.json())

// OpenAI Configuration
const apiKey = process.env.OPENAI_API_KEY;

const client = new OpenAI({ apiKey });

// Test API
// GET - http://localhost:3000/
app.get("/", (req, res) => {
  res.send("API is Working");
});

app.post("/generator", async (req,res)=>{
  // 1. Data from Frontend
  const data = req.body;

  // 2. DB Logic / LLM Logic
  const response = await client.responses.create({
    model: "gpt-6.2-astra",
    input: `You are a friendly greeting assistant. Generate a unique, creative, warm, and personalized greeting for the person named ${data.name}. Keep the greeting within 2-3 sentences. Use simple English and make it engaging. Return only the greeting.`,
  });
  
  // 3, Data to Frontend
  res.send(response.output_text)
})

// Start Server
app.listen(3000);