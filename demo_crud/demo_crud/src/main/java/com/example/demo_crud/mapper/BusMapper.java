package com.example.demo_crud.mapper;

import com.example.demo_crud.dto.BusDTO;
import com.example.demo_crud.entity.Bus;

public class BusMapper {
      
    public BusMapper getBusMapper() {
        return busMapper;
    }

    public BusMapper busMapper;

    public static BusDTO toDTO(Bus bus) {
        BusDTO dto = new BusDTO();
        dto.setId(bus.getId());
        dto.setBusNumber(bus.getBusNumber());
        dto.setRoute(bus.getRoute());
        dto.setCapacity(bus.getCapacity());
        return dto;
    }

    public static Bus toEntity(BusDTO dto) {
        return Bus.builder()
                .id(dto.getId())
                .busNumber(dto.getBusNumber())
                .route(dto.getRoute())
                .capacity(dto.getCapacity())
                .build();
    }
}
