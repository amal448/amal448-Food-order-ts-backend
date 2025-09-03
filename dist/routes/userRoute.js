import express from 'express';
import { createCurrentUser, getCurrentUser, updateCurrentUser } from '../controllers/userController.js';
import { jwtCheck, jwtParse } from '../middleware/auth.js';
import { validateMyUserRequest } from '../middleware/validation.js';
const userRoute = express.Router();
userRoute.post('/', jwtCheck, createCurrentUser);
userRoute.put('/', jwtParse, jwtCheck, validateMyUserRequest, updateCurrentUser);
userRoute.get('/', jwtCheck, jwtParse, getCurrentUser);
export default userRoute;
//# sourceMappingURL=userRoute.js.map