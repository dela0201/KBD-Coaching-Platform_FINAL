const transitions = {
    Draft: ["Active", "Archived"],
    Active: ["Completed", "Archived"],
    Completed: ["Active", "Archived"],
    Archived: ["Draft"]
};

function allowedProgrammeStatuses(status, role) {
    const next = transitions[status] || [];
    if (role === "Admin") return next;
    if (role === "Coach" && status !== "Archived") {
        return next.filter(value => value !== "Archived");
    }
    return [];
}

function findSessionConflict(get, {
    sessionDate, startTime, endTime, coachID, participantID, excludeSessionID = 0
}) {
    if (!startTime) return null;

    // Compare elapsed seconds so an implied end after midnight doesn't wrap to 00:00.
    return get(
        `SELECT SessionID FROM Sessions
         WHERE SessionDate = ?
           AND Status IN ('Scheduled', 'Rescheduled')
           AND (CoachID = ? OR ParticipantID = ?)
           AND SessionID <> ?
           AND unixepoch(StartTime) < COALESCE(unixepoch(?), unixepoch(?) + 3600)
           AND COALESCE(unixepoch(EndTime), unixepoch(StartTime) + 3600) > unixepoch(?)
         LIMIT 1`,
        [sessionDate, coachID, participantID, excludeSessionID, endTime, startTime, startTime]
    );
}

module.exports = { allowedProgrammeStatuses, findSessionConflict };
