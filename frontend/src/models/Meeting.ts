import { MeetingDraft } from "./MeetingDraft";

export interface Meeting extends MeetingDraft {
    id: number
    createdAt: string
    updatedAt: string
}
