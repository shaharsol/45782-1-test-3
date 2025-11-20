export interface Team {
    id: string; // UUID
    name: string;
}

export interface Meeting {
    id: string; // UUID
    team_id: string;
    start_datetime: string; // ISO Date string
    end_datetime: string;   // ISO Date string
    description: string;
    room: string;
    // Optional: include nested team if needed
    team?: Team; 
}

// Interface for the form data used to create a meeting
export interface NewMeetingDto {
    team_id: string;
    start_datetime: string;
    end_datetime: string;
    description: string;
    room: string;
}