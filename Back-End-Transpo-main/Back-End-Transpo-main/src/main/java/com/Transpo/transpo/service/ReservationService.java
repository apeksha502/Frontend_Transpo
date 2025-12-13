package com.Transpo.transpo.service;

import com.Transpo.transpo.exception.BadRequestException;
import com.Transpo.transpo.exception.ConflictException;
import com.Transpo.transpo.exception.NotFoundException;
import com.Transpo.transpo.model.Reservation;
import com.Transpo.transpo.model.Schedule;
import com.Transpo.transpo.repository.ReservationRepository;
import com.Transpo.transpo.repository.ScheduleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepo;
    private final ScheduleRepository scheduleRepo;

    public ReservationService(ReservationRepository reservationRepo, ScheduleRepository scheduleRepo) {
        this.reservationRepo = reservationRepo;
        this.scheduleRepo = scheduleRepo;
    }
    @Transactional
    public Reservation bookSeat(String scheduleId, String passengerName, String passengerEmail, int seatNumber) {
        // lock schedule row for update using repository method
        Schedule schedule = scheduleRepo.findScheduleById(scheduleId);
        if (schedule == null) throw new NotFoundException("Schedule not found: " + scheduleId);

        // Get max seat from availableSeats or assume standard capacity
        int maxSeat = 50; // Default max seats; can be stored in Schedule if needed
        if (seatNumber < 1 || seatNumber > maxSeat)
            throw new BadRequestException("Seat number must be between 1 and " + maxSeat);

        if (schedule.getAvailableSeats() <= 0)
            throw new ConflictException("No seats available");

        // prevent duplicate seat booking
        List<Reservation> existing = reservationRepo.findByScheduleId(scheduleId);
        for (Reservation r : existing) {
            if (r.getSeatNumber() == seatNumber) {
                throw new ConflictException("Seat " + seatNumber + " already taken for this schedule");
            }
        }

        // decrease availability
        schedule.setAvailableSeats(schedule.getAvailableSeats() - 1);
        // optionally scheduleRepo.save(schedule); but within @Transactional it's fine

        Reservation res = new Reservation();
        res.setScheduleId(scheduleId);
        res.setPassengerName(passengerName);
        res.setPassengerEmail(passengerEmail);
        res.setSeatNumber(seatNumber);

        return reservationRepo.save(res);
    }

    public List<Reservation> getByEmail(String email) {
        return reservationRepo.findByPassengerEmail(email);
    }

    public List<Reservation> getAllReservations() {
        return reservationRepo.findAll();
    }

    public Reservation getReservationById(String id) {
        return reservationRepo.findById(id).orElseThrow(() -> new NotFoundException("Reservation not found: " + id));
    }

    @Transactional
    public Reservation updateReservation(String reservationId, com.Transpo.transpo.dto.ReservationDTO dto) {
        Reservation r = reservationRepo.findById(reservationId)
                .orElseThrow(() -> new IllegalArgumentException("Reservation not found"));

        // Do not support changing schedule via update for simplicity
        if (dto.getScheduleId() != null && !dto.getScheduleId().equals(r.getScheduleId())) {
            throw new IllegalArgumentException("Changing schedule is not supported");
        }

        int newSeat = dto.getSeatNumber();
        if (newSeat != r.getSeatNumber()) {
            int totalSeats = 50; // Default max seats
            if (newSeat < 1 || newSeat > totalSeats) {
                throw new IllegalArgumentException("Seat number out of range");
            }
            boolean taken = reservationRepo.findByScheduleId(r.getScheduleId())
                    .stream()
                    .anyMatch(x -> !x.getId().equals(reservationId) && x.getSeatNumber() == newSeat);
            if (taken) {
                throw new IllegalArgumentException("Seat already booked");
            }
            r.setSeatNumber(newSeat);
        }

        if (dto.getPassengerName() != null) r.setPassengerName(dto.getPassengerName());
        if (dto.getPassengerEmail() != null) r.setPassengerEmail(dto.getPassengerEmail());

        return reservationRepo.save(r);
    }

    @Transactional
    public void cancelReservation(String reservationId) {
        Reservation r = reservationRepo.findById(reservationId).orElseThrow(
                () -> new NotFoundException("Reservation not found: " + reservationId)
        );
        String scheduleId = r.getScheduleId();
        if (scheduleId != null) {
            Schedule schedule = scheduleRepo.findScheduleById(scheduleId);
            if (schedule != null) {
                schedule.setAvailableSeats(schedule.getAvailableSeats() + 1);
            }
        }
        reservationRepo.delete(r);
    }
}
