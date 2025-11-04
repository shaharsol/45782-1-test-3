/* eslint-disable semi */
import { ChangeEvent, useEffect, useState } from 'react';
import './Meetings.css';
import { DevelopmentGroup } from '../../../models/DevGroup';
import GroupService from '../../../services/groups'
import MeetingsService from '../../../services/meetings'
import { Meeting } from '../../../models/Meeting';


export default function Meetings() {

    const [groups, setGroups] = useState<DevelopmentGroup[]>([]);
    const [meetings, setMeetings] = useState<Meeting[]>([])
    const [selectedGroupId, setSelectedGroupId] = useState<string>('')


    // Get all dev groups and set it to the state
    useEffect(() => {

        (async () => {
            try {
                const groups = await GroupService.getDevGroups()
                setGroups(groups)
            } catch (e) {
                console.error(e)
            }
        })()
    }, [])

    // get the meetings from a specific group, depends on the reactive-ness of the current selected id
    useEffect(() => {
        if (!selectedGroupId) return;
        (async () => {
            try {
                const groupMeetings = await MeetingsService.meetingsByGroup(selectedGroupId)
                setMeetings(groupMeetings)
            } catch (e) {
                console.error(e)
            }
        })()
    }, [selectedGroupId])


    function handleGroupChange(event: ChangeEvent<HTMLSelectElement>) {
        setSelectedGroupId(event.currentTarget.value)
    }

    return (
        <div>
            <select onChange={handleGroupChange}>
                <option value=''>Select a group</option>
                {groups.map(({ id, name }) => (
                    <option key={id} value={id}>{name}</option>
                ))}
            </select>
            <div>
                {meetings.map(({ id, name, room, startDate }) => {
                    // that replace fix - for some reason, all of the hours were displayed 2+ hours than intended, 
                    // this fix was for the bonus question
                    return (
                        <div key={id}>
                            {name} in {room} — meeting will start at {startDate.slice(0, 16).replace('T', ' ')}
                        </div>

                    );
                })}
            </div>


        </div>
    );
}