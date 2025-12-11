package com.example.demo_crud.dto;

import lombok.Data;

@Data
public class BusDTO {
    private Long id;
    private String busNumber;
    private String route;
    private int capacity;
}
   