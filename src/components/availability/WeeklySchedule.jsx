import React from 'react';
import DaySchedule from './DaySchedule';

const WeeklySchedule = ({
  schedule,
  onToggleSlot,
  onToggleDay,
  onAddTimeSlot,
  onCopySchedule,
  onEditSlot,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {Object.entries(schedule).map(([day, daySchedule]) => (
        <DaySchedule
          key={day}
          day={day}
          daySchedule={daySchedule}
          onToggleSlot={onToggleSlot}
          onToggleDay={onToggleDay}
          onAddTimeSlot={onAddTimeSlot}
          onCopySchedule={onCopySchedule}
          onEditSlot={onEditSlot}
          canCopyFromMonday={day !== 'lundi' && schedule.lundi.active}
        />
      ))}
    </div>
  );
};

export default WeeklySchedule;