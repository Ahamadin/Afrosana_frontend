import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/axiosConfig';
import AvailabilityControls from '../components/availability/AvailabilityControls';
import AvailabilityStats from '../components/availability/AvailabilityStats';
import ScheduleLegend from '../components/availability/ScheduleLegend';
import WeeklySchedule from '../components/availability/WeeklySchedule';
import MonthlyView from '../components/availability/MonthlyView';
import AddSlotModal from '../components/availability/AddSlotModal';

const Availability = () => {
  const { user, loading: authLoading } = useAuth();
  const [activeView, setActiveView] = useState('week');
  const [schedule, setSchedule] = useState({
    lundi: { active: false, slots: [] },
    mardi: { active: false, slots: [] },
    mercredi: { active: false, slots: [] },
    jeudi: { active: false, slots: [] },
    vendredi: { active: false, slots: [] },
    samedi: { active: false, slots: [] },
    dimanche: { active: false, slots: [] },
  });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState('');
  const [stats, setStats] = useState({
    available: 0,
    booked: 0,
    blocked: 0,
    activeDays: 0,
  });
  const [teleconsultations, setTeleconsultations] = useState(0); // New state for teleconsultations

  const dayMapping = {
    monday: 'lundi',
    tuesday: 'mardi',
    wednesday: 'mercredi',
    thursday: 'jeudi',
    friday: 'vendredi',
    saturday: 'samedi',
    sunday: 'dimanche',
  };

  const reverseDayMapping = {
    lundi: 'monday',
    mardi: 'tuesday',
    mercredi: 'wednesday',
    jeudi: 'thursday',
    vendredi: 'friday',
    samedi: 'saturday',
    dimanche: 'sunday',
  };

  // Fonction pour vérifier les chevauchements
  const checkOverlap = (day, startTime, endTime, excludeSlotId = null) => {
    const daySlots = schedule[day].slots;
    const newStart = new Date(`2000-01-01T${startTime}:00`);
    const newEnd = new Date(`2000-01-01T${endTime}:00`);

    return daySlots.some(slot => {
      if (excludeSlotId && slot.slotId === excludeSlotId) return false;
      const slotStart = new Date(`2000-01-01T${slot.originalSlot.startTime}:00`);
      const slotEnd = new Date(`2000-01-01T${slot.originalSlot.endTime}:00`);
      return newStart < slotEnd && newEnd > slotStart;
    });
  };

  // Fonction pour générer les créneaux de 30 minutes
  const generateTimeSlots = (startTime, endTime, slotType, slotId, originalSlot) => {
    const slots = [];
    const start = new Date(`2000-01-01T${startTime}:00`);
    const end = new Date(`2000-01-01T${endTime}:00`);

    const current = new Date(start);
    while (current < end) {
      const timeStr = current.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });

      slots.push({
        time: timeStr,
        available: slotType === 'available',
        type: slotType === 'available' ? 'consultation' : 'blocked',
        slotType,
        slotId,
        originalSlot,
      });

      current.setMinutes(current.getMinutes() + 30);
    }

    return slots;
  };

  // Récupérer les créneaux et les rendez-vous
  const fetchData = async () => {
    try {
      setLoading(true);
      console.log('Récupération des données pour l\'utilisateur:', user.id);

      // Récupérer les créneaux avec user.id
      const slotsResponse = await api.get(`/availabilitySlots?userId=${user.id}`);
      const apiSlots = slotsResponse.data.data || [];

      // Récupérer les rendez-vous avec user.id
      const appointmentsResponse = await api.get(`/appointments/provider?userId=${user.id}`);
      const apiAppointments = appointmentsResponse.data.data.appointments || [];

      console.log('Créneaux récupérés:', apiSlots);
      console.log('Rendez-vous récupérés:', apiAppointments);

      // Initialiser le planning
      const newSchedule = {
        lundi: { active: false, slots: [] },
        mardi: { active: false, slots: [] },
        mercredi: { active: false, slots: [] },
        jeudi: { active: false, slots: [] },
        vendredi: { active: false, slots: [] },
        samedi: { active: false, slots: [] },
        dimanche: { active: false, slots: [] },
      };

      let availableCount = 0;
      let bookedCount = 0;
      let blockedCount = 0;
      const activeDays = new Set();

      // Traiter les créneaux
      apiSlots.forEach(slot => {
        const frenchDay = dayMapping[slot.dayOfWeek];
        if (frenchDay) {
          newSchedule[frenchDay].active = true;
          activeDays.add(frenchDay);

          const timeSlots = generateTimeSlots(
            slot.startTime,
            slot.endTime,
            slot.slotType,
            slot.slotId,
            slot
          );

          newSchedule[frenchDay].slots.push(...timeSlots);

          timeSlots.forEach(timeSlot => {
            if (slot.slotType === 'available') availableCount++;
            else if (slot.slotType === 'blocked') blockedCount++;
          });
        }
      });

      // Trier les créneaux par heure
      Object.keys(newSchedule).forEach(day => {
        newSchedule[day].slots.sort((a, b) => a.time.localeCompare(b.time));
      });

      // Traiter les rendez-vous pour mettre à jour bookedCount
      apiAppointments.forEach(appointment => {
        const scheduledDateTime = new Date(appointment.scheduledDateTime);
        const dayOfWeek = scheduledDateTime.toLocaleString('en-US', { weekday: 'long' }).toLowerCase();
        const frenchDay = dayMapping[dayOfWeek];

        if (frenchDay && newSchedule[frenchDay].active) {
          const appointmentTime = scheduledDateTime.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          });

          // Vérifier si un créneau existe à cet horaire
          const slot = newSchedule[frenchDay].slots.find(s => s.time === appointmentTime);
          if (slot && slot.slotType === 'available') {
            bookedCount++;
            // Marquer le créneau comme réservé
            slot.slotType = 'booked';
            slot.available = false;
            slot.type = 'booked';
          }
        }
      });

      // Traiter les rendez-vous
      const mappedAppointments = apiAppointments.map(appointment => {
        const scheduledDateTime = new Date(appointment.scheduledDateTime);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const isToday = scheduledDateTime.toDateString() === today.toDateString();
        const isTomorrow = scheduledDateTime.toDateString() === tomorrow.toDateString();
        const dateLabel = isToday
          ? "Aujourd'hui"
          : isTomorrow
          ? 'Demain'
          : scheduledDateTime.toLocaleDateString('fr-FR');

        return {
          id: appointment.appointmentId,
          patient: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
          reason: appointment.notes || 'Consultation',
          date: dateLabel,
          time: scheduledDateTime.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          duration: `${appointment.duration} min`,
          price: parseFloat(appointment.price) || 0,
          type: appointment.type,
          status: appointment.status,
          notes: appointment.notes || '',
        };
      });

      // Calculer le nombre de téléconsultations
      const teleconsultationsCount = mappedAppointments.filter(
        apt => apt.type === 'teleconsultation' && ['confirmed', 'completed'].includes(apt.status)
      ).length;

      setSchedule(newSchedule);
      setAppointments(mappedAppointments);
      setStats({
        available: availableCount,
        booked: bookedCount,
        blocked: blockedCount,
        activeDays: activeDays.size,
      });
      setTeleconsultations(teleconsultationsCount); // Store in state

      setError(null);
    } catch (error) {
      console.error('Erreur lors de la récupération des données:', error);
      setError('Impossible de charger les données.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user?.id && user.userType === 'health_professional') {
      fetchData();
    }
  }, [user?.id, authLoading]);

  // Basculer la disponibilité d'un créneau
  const toggleSlot = async (day, time) => {
    try {
      const daySchedule = schedule[day];
      const slot = daySchedule.slots.find(s => s.time === time);

      if (!slot || !slot.slotId) {
        console.warn('Créneau non trouvé ou sans ID:', { day, time, slot });
        return;
      }

      const newSlotType = slot.available ? 'blocked' : 'available';

      console.log('Mise à jour du type de créneau:', {
        slotId: slot.slotId,
        currentType: slot.slotType,
        newType: newSlotType,
      });

      await api.patch(`/availabilitySlots/updateSlotType/${slot.slotId}`, {
        slotType: newSlotType,
      });

      setSchedule(prev => ({
        ...prev,
        [day]: {
          ...prev[day],
          slots: prev[day].slots.map(s =>
            s.slotId === slot.slotId
              ? {
                  ...s,
                  available: !s.available,
                  slotType: newSlotType,
                  type: newSlotType === 'available' ? 'consultation' : 'blocked',
                }
              : s
          ),
        },
      }));

      await fetchData();
    } catch (error) {
      console.error('Erreur lors de la mise à jour du créneau:', error);
      setError('Impossible de mettre à jour le créneau.');
    }
  };

  // Basculer l'activation d'un jour
  const toggleDay = async (day) => {
    try {
      const isActive = !schedule[day].active;
      setSchedule(prev => ({
        ...prev,
        [day]: {
          ...prev[day],
          active: isActive,
        },
      }));

      if (!isActive) {
        const daySlots = schedule[day].slots;
        for (const slot of daySlots) {
          if (slot.slotId) {
            await api.delete(`/availabilitySlots/${slot.slotId}`);
          }
        }
        await fetchData();
      }
    } catch (error) {
      console.error('Erreur lors de la bascule du jour:', error);
      setError('Impossible de modifier l\'état du jour.');
    }
  };

  // Ajouter un nouveau créneau
  const addTimeSlot = (day) => {
    setSelectedDay(day);
    setShowAddModal(true);
  };

  // Gérer l'ajout d'un créneau
  const handleAddSlot = async (slotData) => {
    try {
      console.log('Ajout d\'un nouveau créneau:', slotData);

      if (checkOverlap(selectedDay, slotData.startTime, slotData.endTime)) {
        throw new Error('Le créneau chevauche un créneau existant.');
      }

      const apiData = {
        dayOfWeek: reverseDayMapping[selectedDay],
        startTime: slotData.startTime,
        endTime: slotData.endTime,
        slotType: 'available',
        reason: slotData.reason || null,
      };

      await api.post('/availabilitySlots/create', apiData);

      await fetchData();

      setShowAddModal(false);
      setSelectedDay('');
    } catch (error) {
      console.error('Erreur lors de l\'ajout du créneau:', error);
      setError(error.message || 'Impossible d\'ajouter le créneau.');
    }
  };

  // Modifier un créneau existant
  const editSlot = async (slotId, startTime, endTime) => {
    try {
      console.log('Modification du créneau:', { slotId, startTime, endTime });

      let targetDay = '';
      for (const [day, daySchedule] of Object.entries(schedule)) {
        if (daySchedule.slots.some(slot => slot.slotId === slotId)) {
          targetDay = day;
          break;
        }
      }

      if (!targetDay) {
        throw new Error('Jour non trouvé pour le créneau.');
      }

      if (checkOverlap(targetDay, startTime, endTime, slotId)) {
        throw new Error('Le créneau modifié chevauche un créneau existant.');
      }

      await api.put(`/availabilitySlots/update/${slotId}`, {
        startTime,
        endTime,
      });

      await fetchData();
    } catch (error) {
      console.error('Erreur lors de la modification du créneau:', error);
      setError(error.message || 'Impossible de modifier le créneau.');
    }
  };

  // Copier le planning d'un jour
  const copySchedule = async (fromDay, toDay) => {
    try {
      const fromSlots = schedule[fromDay].slots;
      const apiData = fromSlots
        .filter(slot => slot.slotId)
        .map(slot => ({
          dayOfWeek: reverseDayMapping[toDay],
          startTime: slot.originalSlot.startTime,
          endTime: slot.originalSlot.endTime,
          slotType: slot.slotType,
          reason: slot.originalSlot.reason || null,
        }));

      const toDaySlots = schedule[toDay].slots;
      for (const slot of toDaySlots) {
        if (slot.slotId) {
          await api.delete(`/availabilitySlots/${slot.slotId}`);
        }
      }

      for (const slotData of apiData) {
        await api.post('/availabilitySlots/create', slotData);
      }

      await fetchData();
    } catch (error) {
      console.error('Erreur lors de la copie du planning:', error);
      setError('Impossible de copier le planning.');
    }
  };

  // Sauvegarder les modifications
  const handleSave = async () => {
    try {
      console.log('Sauvegarde du planning...');
      setError(null);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      setError('Impossible de sauvegarder le planning.');
    }
  };

  // Dupliquer une semaine
  const handleDuplicateWeek = () => {
    console.log('Duplication de la semaine...');
    // À implémenter selon les besoins
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-dark-textSecondary">
            Chargement des données...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-error-50 border border-error-200 rounded-lg p-4">
          <p className="text-error-600 dark:text-error-400 text-center">{error}</p>
          <button
            onClick={fetchData}
            className="mt-2 mx-auto block px-4 py-2 bg-error-600 text-white rounded-lg hover:bg-error-700"
          >
            Réessayer
          </button>
        </div>

        <AvailabilityControls
          activeView={activeView}
          setActiveView={setActiveView}
          onSave={handleSave}
          onDuplicateWeek={handleDuplicateWeek}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AvailabilityControls
        activeView={activeView}
        setActiveView={setActiveView}
        onSave={handleSave}
        onDuplicateWeek={handleDuplicateWeek}
      />

      <AvailabilityStats stats={stats} teleconsultations={teleconsultations} />

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-dark-text">
            Planning de la semaine
          </h2>
          <ScheduleLegend />
        </div>

        {activeView === 'week' && (
          <WeeklySchedule
            schedule={schedule}
            onToggleSlot={toggleSlot}
            onToggleDay={toggleDay}
            onAddTimeSlot={addTimeSlot}
            onCopySchedule={copySchedule}
            onEditSlot={editSlot}
          />
        )}

        {activeView === 'month' && <MonthlyView />}
      </div>

      {showAddModal && (
        <AddSlotModal
          day={selectedDay}
          onSave={handleAddSlot}
          onClose={() => {
            setShowAddModal(false);
            setSelectedDay('');
          }}
        />
      )}
    </div>
  );
};

export default Availability;