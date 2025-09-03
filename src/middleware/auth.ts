import type { Request, Response, NextFunction } from "express";
import { auth } from "express-oauth2-jwt-bearer";
import type { JwtPayload } from "jsonwebtoken";
import jwt from 'jsonwebtoken'
import User from "../models/user.js";

declare global{
  namespace Express{
    interface Request{
      userId:string,
      auth0Id:string
    }
  }
}
export const jwtCheck = auth({
  audience: 'mern-food-ordering-app-api',
  issuerBaseURL: 'https://dev-xcorqhjpfjicuo5h.us.auth0.com/',
  tokenSigningAlg: 'RS256'
});

export const jwtParse = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.sendStatus(401)
  }
  const token = authHeader?.split(" ")[1];
  if (!token) {
    return res.sendStatus(401); // stop if no token
  }

  try {
    const decoded = jwt.decode(token) as jwt.JwtPayload
    const auth0Id = decoded.sub;

    const user = await User.findOne({ auth0Id })
    if (!user) return res.sendStatus(401);

    req.auth0Id = auth0Id as string;
    req.userId = user._id.toString();
    next()
  }
  catch (error) {
    return res.sendStatus(401)
  }
}