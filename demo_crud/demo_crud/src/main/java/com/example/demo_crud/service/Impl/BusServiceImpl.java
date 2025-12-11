package com.example.demo_crud.service.Impl;
import com.example.demo_crud.service.BusService;
import com.example.demo_crud.repository.BusRepository;
import com.example.demo_crud.dto.BusDTO;
import com.example.demo_crud.mapper.BusMapper;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BusServiceImpl implements BusService {
    // Implementation details would go here
    @Autowired
    private BusRepository busRepository;
    // BusMapper provides static conversion helpers; no Spring bean required

    @Override
    public BusDTO saveBus(BusDTO dto) {
        // Implementation for saving a bus
        return BusMapper.toDTO(
                busRepository.save(
                        BusMapper.toEntity(dto)
                )
        );
}
    @Override
    public List<BusDTO> getAllBuses() {
        // Implementation for retrieving all buses
        return busRepository.findAll().stream()
                .map(BusMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public BusDTO getBusById(Long id) {
        // Implementation for retrieving a bus by ID
        return BusMapper.toDTO(busRepository.findById(id).orElse(null));
    }

    @Override
    public void deleteBus(Long id) {
        // Implementation for deleting a bus
        busRepository.deleteById(id);
    }
}