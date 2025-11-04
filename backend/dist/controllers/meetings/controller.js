"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterByDevTeam = filterByDevTeam;
exports.createMeeting = createMeeting;
// import { Op } from 'sequelize'
const DevTeam_1 = __importDefault(require("../../models/DevTeam"));
const Meeting_1 = __importDefault(require("../../models/Meeting"));
function filterByDevTeam(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { meetings } = yield DevTeam_1.default.findByPk(req.params.devTeamId, {
                include: [Meeting_1.default]
            });
            res.json(meetings);
        }
        catch (e) {
            next(e);
        }
    });
}
function createMeeting(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            console.log(`the new is: ${req.body}`);
            const newMeeting = yield Meeting_1.default.create(req.body);
            yield newMeeting.reload({ include: DevTeam_1.default });
            res.json(newMeeting);
        }
        catch (e) {
            next(e);
        }
    });
}
