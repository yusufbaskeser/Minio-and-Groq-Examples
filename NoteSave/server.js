import express from "express";
import cors from "cors";
import Groq from "groq-sdk";
import dotenv from "dotenv";
import { Client } from "minio";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

 function generateCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});


export const minioClient = new Client({
  endPoint: "127.0.0.1",
  port: 9000,
  useSSL: false,
  accessKey: "minioadmin",
  secretKey: "minioadmin"
});



app.post("/chat", async (req, res) => {
  try {
    const msg = req.body.message.trim();

    if (/^\d{4}$/.test(msg)) {
      try {
        const stream = await minioClient.getObject("notes", `${msg}.txt`);
        let data = "";

        stream.on("data", chunk => data += chunk);
        stream.on("end", () => {
          res.json({
            reply: `📌 İstediğin not:\n\n${data}`
          });
        });
        return;
      } catch {
        return res.json({ reply: "Cant find that note bro" });
      }
    }

    const code = generateCode();

    await minioClient.putObject(
      "notes",
      `${code}.txt`,
      msg
    );

    res.json({
      reply: `This is your note code bro: 📌 ${code} you can call that code with enter that number to get your note back.`
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error" });
  }
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");


 

});
