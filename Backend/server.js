import app from "./src/app.js";
import { configDotenv } from "dotenv";

configDotenv()
app.listen(process.env.PORT , ()=>{
    console.log("server is running on PORT 5000")
})
