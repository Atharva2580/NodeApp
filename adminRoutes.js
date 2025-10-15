import express from 'express';
import { adminLogin, adminLogOut, adminRegister } from '../logicalLayer/adminController.js';

const adminRouter = express.Router();

adminRouter.get('/login', adminLogin);
adminRouter.get('/register', adminRegister);
adminRouter.get('/logout', adminLogOut);

export default adminRouter;