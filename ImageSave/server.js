import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Client } from "minio";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const minioClient = new Client({
  endPoint: "127.0.0.1",
  port: 9000,
  useSSL: false,
  accessKey: "minioadmin",
  secretKey: "minioadmin"
});

const BUCKET = "images";

app.post("/image/upload-url", async (req, res) => {
  try {
    const { filename } = req.body;

    const url = await minioClient.presignedPutObject(
      BUCKET,
      filename,
      60
    );

    res.json({ url });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "upload-url error" });
  }
});


app.get("/image/download-url/:name", async (req, res) => {
  try {
    const url = await minioClient.presignedGetObject(
      BUCKET,
      req.params.name,
      60
    );

    res.json({ url });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "download-url error" });
  }
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
