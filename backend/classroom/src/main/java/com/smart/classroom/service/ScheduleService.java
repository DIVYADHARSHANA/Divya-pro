package com.smart.classroom.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smart.classroom.model.Schedule;
import com.smart.classroom.repository.ScheduleRepository;

@Service
public class ScheduleService {

    @Autowired
    private ScheduleRepository repository;

    public Schedule addSchedule(Schedule schedule) {
        return repository.save(schedule);
    }

    public List<Schedule> getAllSchedules() {
        return repository.findAll();
    }

    public Optional<Schedule> getScheduleById(String id) {
        return repository.findById(id);
    }

    public Schedule updateSchedule(String id, Schedule schedule) {
        schedule.setId(id);
        return repository.save(schedule);
    }

    public void deleteSchedule(String id) {
        repository.deleteById(id);
    }

    public long getTotalSchedules() {
        return repository.count();
    }
}
