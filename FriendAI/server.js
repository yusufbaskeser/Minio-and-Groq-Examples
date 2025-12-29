import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const memory = [];


app.post("/chat", async (req, res) => {
  try {
    const msg = req.body.message;

     memory.push({
      role: "user",
      content: msg
    });

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are FriendAI, a friendly, chill assistant that talks like a close friend and always call him with his name if he or she said it. Keep your answers short and informal. and speak in street slang."
        },...memory,
        {
          role: "user",
          content: msg
        }
      ]
    });

    const reply = completion.choices[0].message.content;

     memory.push({
      role: "assistant",
      content: reply
    });


    res.json({ reply });

  } catch (err) {
    console.error(err);
    res.json({ reply: "FriendAI sleeping say goodnight :)" });
  }
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
