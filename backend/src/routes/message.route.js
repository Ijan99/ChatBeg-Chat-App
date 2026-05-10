import express from "express";
//import dotenv from "dotenv";

//dotenv.config();

const router = express.Router();

//const PORT = process.env.PORT || 3000;

router.get("/send", (req, res) => {
  res.send("send message endpoint");
})

export default router;