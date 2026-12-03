import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();
router.get("/test",(req,res)=>{
    res.send("AI ROUTES WORKING SUCCESSFULLY");
});
router.post("/summarize"   , async (req, res) =>{
    try{
        const {task}=req.body;
        const response=await ai.models.generateContent({
            model:"gemini-1.5-turbo",
            contents:"Summarize this task in 50 words or less : ${task};"
        });
    res.json({
        summary:response.text
    });
}
catch(error){
    console.error("GEMINI ERROR :",error);
    res.status(500).json({
        message:"AI summary failed",
        error:error.message
    });
}
});
export default router;