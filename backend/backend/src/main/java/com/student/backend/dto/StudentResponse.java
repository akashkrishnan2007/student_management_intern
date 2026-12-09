package com.student.backend.dto;

import com.student.backend.entity.Student;
import java.time.LocalDateTime;

public class StudentResponse {

    private Long id;
    private String rollNumber;
    private String name;
    private String email;
    private String phone;
    private String department;
    private Integer year;
    private String gender;
    private LocalDateTime createdAt;

    public static StudentResponse from(Student s) {
        StudentResponse r = new StudentResponse();
        r.id = s.getId();
        r.rollNumber = s.getRollNumber();
        r.name = s.getName();
        r.email = s.getEmail();
        r.phone = s.getPhone();
        r.department = s.getDepartment();
        r.year = s.getYear();
        r.gender = s.getGender();
        r.createdAt = s.getCreatedAt();
        return r;
    }

    public Long getId() { return id; }
    public String getRollNumber() { return rollNumber; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getDepartment() { return department; }
    public Integer getYear() { return year; }
    public String getGender() { return gender; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
