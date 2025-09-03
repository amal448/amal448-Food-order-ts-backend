import type { Request, Response } from 'express';
declare const createCurrentUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const updateCurrentUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getCurrentUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export { createCurrentUser, updateCurrentUser, getCurrentUser };
//# sourceMappingURL=userController.d.ts.map