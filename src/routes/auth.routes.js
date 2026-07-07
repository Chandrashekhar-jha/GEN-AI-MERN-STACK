const { Router } = require("express");
const { registerUserController } = require("../controllers/auth.controller");
const { loginUserController} = require("../controllers/auth.controller");
const { logoutUserController} = require("../controllers/auth.controller");

const authRouter = Router();

authRouter.post("/register", registerUserController);

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */

authRouter.post("/login", loginUserController);

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add token in blacklist
 * @access public
 */
authRouter.get("/logout", logoutUserController)

module.exports = authRouter;