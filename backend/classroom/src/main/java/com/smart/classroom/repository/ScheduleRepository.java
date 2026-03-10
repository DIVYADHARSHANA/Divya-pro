package com.smart.classroom.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.smart.classroom.model.Schedule;

public interface ScheduleRepository extends MongoRepository<Schedule, String> {
}