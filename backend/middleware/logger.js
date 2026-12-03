const logger=(req,res,next)=>{
    console.log("Logger Middleware");
    console.log("URL:",req.originalUrl);
    console.log("METHOD:",req.method);
    next();
};
console.log("Logger Middleware Loaded");
export default logger;