"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMeetingValidator = exports.meetingByIdValidator = void 0;
const joi_1 = __importDefault(require("joi"));
// import { CreatedAt } from "sequelize-typescript";
exports.meetingByIdValidator = joi_1.default.object({
    id: joi_1.default.string().uuid().required()
});
exports.createMeetingValidator = joi_1.default.object({
    devTeamId: joi_1.default.string().uuid().required(),
    description: joi_1.default.string().min(2).max(255).required(),
    room: joi_1.default.string().required(),
    startedAt: joi_1.default.date().required(),
    endedAt: joi_1.default.date().required()
});
