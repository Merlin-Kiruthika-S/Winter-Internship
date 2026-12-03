import "dotenv/config";
import {config} from "@google/gemini";
const ai=new GoogleGenAI({
    apikey:process.env.GEMINI_API_KEY
});
export default ai;