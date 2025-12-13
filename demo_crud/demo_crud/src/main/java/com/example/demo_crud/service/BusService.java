package com.example.demo_crud.service;

import com.example.demo_crud.dto.BusDTO;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface BusService {
    BusDTO saveBus(BusDTO dto);

    List<BusDTO> getAllBuses();

    BusDTO getBusById(Long id);

    void deleteBus(Long id);
}   
