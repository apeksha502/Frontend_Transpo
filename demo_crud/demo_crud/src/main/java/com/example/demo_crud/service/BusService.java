package com.example.demo_crud.service;

import com.example.demo_crud.dto.BusDTO;
import com.example.demo_crud.entity.Bus;
import com.example.demo_crud.mapper.BusMapper;
import com.example.demo_crud.repository.BusRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public interface BusService {
    BusDTO saveBus(BusDTO dto);

    List<BusDTO> getAllBuses();

    BusDTO getBusById(Long id);

    void deleteBus(Long id);
}   
