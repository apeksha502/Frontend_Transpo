package com.Transpo.transpo.service;

import com.Transpo.transpo.model.Schedule;
import com.Transpo.transpo.repository.ScheduleRepository;
import com.Transpo.transpo.repository.ReservationRepository;
import com.Transpo.transpo.repository.RouteRepository;
import com.Transpo.transpo.model.Route;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ScheduleService {

    private final ScheduleRepository scheduleRepo;
    private final ReservationRepository reservationRepo;
    private final RouteRepository routeRepo;

    public ScheduleService(ScheduleRepository scheduleRepo, ReservationRepository reservationRepo, RouteRepository routeRepo) {
        this.scheduleRepo = scheduleRepo;
        this.reservationRepo = reservationRepo;
        this.routeRepo = routeRepo;
    }

    public Schedule create(Schedule s) {
        // Initialize availableSeats based on busId if needed
        return scheduleRepo.save(s);
    }

    public List<Schedule> list() {
        return scheduleRepo.findAll();
    }

    public Schedule get(String id) {
        return scheduleRepo.findById(id).orElse(null);
    }

    /**
     * Return reserved seat numbers for schedule and available seats count.
     */
    public SeatInfo getSeatInfo(String scheduleId) {
        List<Integer> reserved = reservationRepo.findByScheduleId(scheduleId)
                .stream().map(r -> r.getSeatNumber()).collect(Collectors.toList());
        Schedule s = scheduleRepo.findById(scheduleId).orElse(null);
        int available = s == null ? 0 : s.getAvailableSeats();
        return new SeatInfo(reserved, available);
    }

    public static class SeatInfo {
        private final List<Integer> reservedSeats;
        private final int availableSeats;
        public SeatInfo(List<Integer> reservedSeats, int availableSeats) {
            this.reservedSeats = reservedSeats;
            this.availableSeats = availableSeats;
        }
        public List<Integer> getReservedSeats() { return reservedSeats; }
        public int getAvailableSeats() { return availableSeats; }
    }

    /**
     * Find schedules matching a route origin and destination.
     * Approach: resolve the Route by origin+destination, then query schedules by routeId.
     */
    public List<Schedule> findByOriginAndDestination(String origin, String destination) {
        if (routeRepo == null) return List.of();
        return routeRepo.findByOriginAndDestination(origin, destination)
                .map(Route::getId)
                .map(routeId -> scheduleRepo.findByRouteId(routeId))
                .orElse(List.of());
    }
}
