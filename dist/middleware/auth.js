import { auth } from "express-oauth2-jwt-bearer";
import jwt from 'jsonwebtoken';
import User from "../models/user.js";
export const jwtCheck = auth({
    audience: 'mern-food-ordering-app-api',
    issuerBaseURL: 'https://dev-xcorqhjpfjicuo5h.us.auth0.com/',
    tokenSigningAlg: 'RS256'
});
export const jwtParse = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.sendStatus(401);
    }
    const token = authHeader?.split(" ")[1];
    if (!token) {
        return res.sendStatus(401); // stop if no token
    }
    try {
        const decoded = jwt.decode(token);
        const auth0Id = decoded.sub;
        const user = await User.findOne({ auth0Id });
        if (!user)
            return res.sendStatus(401);
        req.auth0Id = auth0Id;
        req.userId = user._id.toString();
        next();
    }
    catch (error) {
        return res.sendStatus(401);
    }
};
//# sourceMappingURL=auth.js.map