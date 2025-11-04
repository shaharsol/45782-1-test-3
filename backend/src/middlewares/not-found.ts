import { NextFunction, Request, Response } from "express";

export default function notFound(req: Request, res: Response, next: NextFunction) {
    next({
        status: 404,
        message: `iv'e been in every floor of the ship, iv'e been in every fucking room, and there is NOTHING! NOTHING!`
    })
}
