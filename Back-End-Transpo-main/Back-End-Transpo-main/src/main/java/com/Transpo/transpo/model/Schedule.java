package com.Transpo.transpo.model;

import org.springframework.data.annotation.Id;
import java.time.LocalDateTime;

import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "schedules")
public class Schedule {

    @Id
    
    private String id;

   
    private String busId;
   
    private String routeId;

    private LocalDateTime departurTime;

    private double fare;

    //available seats to book (keeps updated)
    private int availableSeats;

    public Schedule() {
    }

    public Schedule(String busId, String routeId, LocalDateTime departurTime, double fare, int availableSeats) {
        this.busId = busId;
        this.routeId = routeId;
        this.departurTime = departurTime;
        this.fare = fare;
        this.availableSeats = availableSeats;
    }

    //getters and setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getBusId(){return busId; }
    public void setBusId(String busId){ this.busId = busId; }

    public String getRouteId(){ return routeId; }
    public void setRouteId(String routeId){ this.routeId = routeId; }

    public LocalDateTime getDeparturTime() {
        return departurTime;
    }

    public void setDeparturTime(LocalDateTime departurTime) {
        this.departurTime = departurTime;
    }

    public double getFare() {
        return fare;
    }

    public void setFare(double fare) {
        this.fare = fare;
    }

    public int getAvailableSeats() {
        return availableSeats;
    }

    public void setAvailableSeats(int availableSeats) {
        this.availableSeats = availableSeats;
    }

}
