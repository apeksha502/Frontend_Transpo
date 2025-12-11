package com.example.demo_crud.controller;

import com.example.demo_crud.dto.BusDTO;
import com.example.demo_crud.service.BusService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
public class BusController {

    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    @PostMapping
    public BusDTO createBus(@RequestBody BusDTO dto) {
        return busService.saveBus(dto);
    }

    @GetMapping
    public List<BusDTO> getAllBuses() {
        return busService.getAllBuses();
    }

    @GetMapping("/{id}")
    public BusDTO getBusById(@PathVariable Long id) {
        return busService.getBusById(id);
    }

    @PutMapping("/{id}")
    public BusDTO updateBus(@PathVariable Long id, @RequestBody BusDTO dto) {
        dto.setId(id);
        return busService.saveBus(dto);
    }

    @DeleteMapping("/{id}")
    public String deleteBus(@PathVariable Long id) {
        busService.deleteBus(id);
        return "Bus deleted successfully";
    }
}
