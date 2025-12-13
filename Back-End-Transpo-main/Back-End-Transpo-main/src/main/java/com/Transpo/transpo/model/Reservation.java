package com.Transpo.transpo.model;


import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "reservations")
public class Reservation {

    @Id
    private String id;
    private String scheduleId;
    private String passengerName;
    private String passengerEmail;
    private int seatNumber;

    private LocalDateTime bookingTime = LocalDateTime.now();

    public Reservation() {
    }

    public Reservation(String id, String scheduleId, String passengerName, String passengerEmail, int seatNumber, LocalDateTime bookingTime) {
        this.id = id;
        this.scheduleId = scheduleId;
        this.passengerName = passengerName;
        this.passengerEmail = passengerEmail;
        this.seatNumber = seatNumber;
        this.bookingTime = bookingTime;
    }

    //getters and setters

    public String getId() {
        return id;
    }
    public void setId(String id){this.id = id;}

    public String getScheduleId(){return scheduleId;}
    public void setScheduleId(String scheduleId){ this.scheduleId = scheduleId; }

    public String getPassengerName() {
        return passengerName;
    }

    public void setPassengerName(String passengerName) {
        this.passengerName = passengerName;
    }

    public String getPassengerEmail() {
        return passengerEmail;
    }

    public void setPassengerEmail(String passengerEmail) {
        this.passengerEmail = passengerEmail;
    }

    public int getSeatNumber() {
        return seatNumber;
    }

    public void setSeatNumber(int seatNumber) {
        this.seatNumber = seatNumber;
    }

    public LocalDateTime getBookingTime() {
        return bookingTime;
    }

    public void setBookingTime(LocalDateTime bookingTime) {
        this.bookingTime = bookingTime;
    }
}
