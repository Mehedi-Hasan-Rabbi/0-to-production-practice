import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()


app.use(express.json())
app.use(cors(
    {
        origin: [
            process.env.FRONTEND_URL,
            
            "http://localhost:5173",
            // We can also add fallback port if "http://localhost:5173/" fails.

            "http://localhost:3000",           // Simple server port to run React
            // Add production URL
        ],
        credentials: true,                                  // To accept cookies, configuration headers etc.
        // methods: ["GET", "POST"],                           // Which type of methods this server will accept
        // allowedHeaders: ["Content-Type", "Authorization"]   // Allow Default + these headers.
    }
))


app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from the backend! 🆗" });
});


const PORT = process.env.PORT || 5000
app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server is running at http://localhost:${PORT}`)
})