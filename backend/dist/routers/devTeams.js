"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("../controllers/devTeams/controller");
// import { productByIdValidator } from "../controllers/meetings/validator";
// import validation from "../middlewares/validation";
const router = (0, express_1.Router)();
router.get('/', controller_1.getAll);
exports.default = router;
