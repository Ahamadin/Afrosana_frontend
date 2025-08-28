import React, { useState } from 'react';
import { Clock, Plus, Copy } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import TimeSlot from './TimeSlot';
import DayToggle from './DayToggle';

const DaySchedule = ({
  day,
  daySchedule,
  onToggleSlot,
  onToggleDay,
  onAddTimeSlot,
  onCopySchedule,
  onEditSlot,
  canCopyFromMonday,
}) => {
  const [editingSlot, setEditingSlot] = useState(null);
  const [newStartTime, setNewStartTime] = useState('');
  const [newEndTime, setNewEndTime] = useState('');

  // Regrouper les créneaux par slotId pour afficher les plages horaires complètes
  const groupedSlots = [];
  const seenSlotIds = new Set();
  daySchedule.slots.forEach(slot => {
    if (!seenSlotIds.has(slot.slotId)) {
      seenSlotIds.add(slot.slotId);
      groupedSlots.push({
        slotId: slot.slotId,
        startTime: slot.originalSlot.startTime,
        endTime: slot.originalSlot.endTime,
        available: slot.available,
        slotType: slot.slotType,
        originalSlot: slot.originalSlot,
      });
    }
  });

  const handleEditSlot = (slotId, startTime, endTime) => {
    setEditingSlot(slotId);
    setNewStartTime(startTime);
    setNewEndTime(endTime);
  };

  const handleSubmitEdit = (slotId) => {
    if (!newStartTime || !newEndTime) {
      alert('Veuillez remplir les champs heure de début et heure de fin.');
      return;
    }

    const start = new Date(`2000-01-01T${newStartTime}:00`);
    const end = new Date(`2000-01-01T${newEndTime}:00`);
    if (end <= start) {
      alert('L\'heure de fin doit être postérieure à l\'heure de début.');
      return;
    }

    onEditSlot(slotId, newStartTime, newEndTime);
    setEditingSlot(null);
    setNewStartTime('');
    setNewEndTime('');
  };

  return (
    <Card className="relative">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text capitalize">
            {day}
          </h3>
          <Badge variant={daySchedule.active ? 'success' : 'default'}>
            {daySchedule.active ? 'Actif' : 'Fermé'}
          </Badge>
        </div>
        <DayToggle
          active={daySchedule.active}
          onToggle={() => onToggleDay(day)}
        />
      </div>

      {daySchedule.active ? (
        <>
          <div className="space-y-2 mb-4">
            {groupedSlots.map(slot => (
              <div key={slot.slotId}>
                {editingSlot === slot.slotId ? (
                  <div className="flex items-center space-x-2 p-3 border-2 border-neutral-200 dark:border-dark-border rounded-lg bg-neutral-50 dark:bg-dark-surface">
                    <input
                      type="time"
                      value={newStartTime}
                      onChange={e => setNewStartTime(e.target.value)}
                      className="p-2 border border-neutral-300 dark:border-dark-border rounded bg-white dark:bg-dark-card text-neutral-900 dark:text-dark-text"
                    />
                    <input
                      type="time"
                      value={newEndTime}
                      onChange={e => setNewEndTime(e.target.value)}
                      className="p-2 border border-neutral-300 dark:border-dark-border rounded bg-white dark:bg-dark-card text-neutral-900 dark:text-dark-text"
                    />
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => handleSubmitEdit(slot.slotId)}
                    >
                      Confirmer
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingSlot(null)}
                    >
                      Annuler
                    </Button>
                  </div>
                ) : (
                  <TimeSlot
                    slotId={slot.slotId}
                    time={`${slot.startTime} - ${slot.endTime}`}
                    available={slot.available}
                    onToggle={() => onToggleSlot(day, slot.startTime)}
                    onEdit={() => handleEditSlot(slot.slotId, slot.startTime, slot.endTime)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200 dark:border-dark-border">
            <Button variant="outline" size="sm" onClick={() => onAddTimeSlot(day)}>
              <Plus className="w-4 h-4" />
              Ajouter
            </Button>
            {canCopyFromMonday && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onCopySchedule('lundi', day)}
              >
                <Copy className="w-4 h-4" />
                Copier lundi
              </Button>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-8 text-neutral-500 dark:text-dark-textSecondary">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Jour de fermeture</p>
        </div>
      )}
    </Card>
  );
};

export default DaySchedule;