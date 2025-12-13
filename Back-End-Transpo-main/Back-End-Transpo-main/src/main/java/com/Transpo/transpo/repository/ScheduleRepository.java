package com.Transpo.transpo.repository;

import com.Transpo.transpo.model.Schedule;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ScheduleRepository extends MongoRepository<Schedule, String> {

    // Schedule stores routeId (String). Replace invalid property-based query
    // (which referenced non-existent Schedule.routeOrigin) with a query
    // that searches by the stored routeId. Higher-level code should resolve
    // Route(s) by origin/destination and pass the routeId(s) here.
    List<Schedule> findByRouteId(String routeId);

    Schedule findScheduleById(String id);
}
