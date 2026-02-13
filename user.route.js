import experss from "express";
import { forgetPassword, login, resetPassword, setPassword, userRegister, verifyOTP } from "../controllers/users.controllers.js";
const userRouter = experss.Router();

// Sample controller function
userRouter.post("/verify-account", userRegister);
userRouter.post("/verify-otp", verifyOTP);
userRouter.post("/set-password", setPassword);
userRouter.post("/login", login);
userRouter.post("/forget-password",forgetPassword);
userRouter.post("/reset-password/:token",resetPassword);


export default userRouter;
