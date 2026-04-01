package com.smart.classroom.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "schedule")
public class Schedule {

    @Id
    private String id;
    private String subject;
    private String teacher;
    private String room;
    private String time;
    private String day;
    private String semester;
    private String color;

    public Schedule() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getTeacher() { return teacher; }
    public void setTeacher(String teacher) { this.teacher = teacher; }
    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }
    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
}