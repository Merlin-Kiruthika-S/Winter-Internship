import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 60 * 1000 * 1, // 1 minute
    limit: 5,
    message: {
        message: "Too many requests from this IP, please try again after a minute."
    },
    StandardHeaders: true,
    legacyHeaders: false
});
export default aiLimiter;