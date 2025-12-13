package com.Transpo.transpo.mapper;

import com.Transpo.transpo.dto.ScheduleDTO;
import com.Transpo.transpo.model.Schedule;

public class ScheduleMapper {

    public static ScheduleDTO toDto(Schedule s) {
        if (s == null) return null;
        ScheduleDTO d = new ScheduleDTO();
        d.setId(s.getId());
        d.setBusId(s.getBusId());
        d.setRouteId(s.getRouteId());
        d.setDepartureTime(s.getDeparturTime());
        d.setFare(s.getFare());
        d.setAvailableSeats(s.getAvailableSeats());
        return d;
    }
}
