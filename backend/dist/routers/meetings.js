"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_1 = __importDefault(require("../middlewares/validation"));
const validator_1 = require("../controllers/meetings/validator");
const controller_1 = require("../controllers/meetings/controller");
const router = (0, express_1.Router)();
router.post('/', (0, validation_1.default)(validator_1.createMeetingValidator), controller_1.createMeeting);
router.get('/:devTeamId', (0, validation_1.default)(validator_1.meetingByIdValidator), controller_1.filterByDevTeam);
exports.default = router;
