package com.student.backend.dto;

import java.util.Map;

public class StatsResponse {

    private long totalStudents;
    private long maleStudents;
    private long femaleStudents;
    private long totalDepartments;
    private Map<String, Long> studentsByDepartment;
    private Map<Integer, Long> studentsByYear;

    public StatsResponse(long totalStudents, long maleStudents, long femaleStudents,
                         long totalDepartments, Map<String, Long> studentsByDepartment,
                         Map<Integer, Long> studentsByYear) {
        this.totalStudents = totalStudents;
        this.maleStudents = maleStudents;
        this.femaleStudents = femaleStudents;
        this.totalDepartments = totalDepartments;
        this.studentsByDepartment = studentsByDepartment;
        this.studentsByYear = studentsByYear;
    }

    public long getTotalStudents() { return totalStudents; }
    public long getMaleStudents() { return maleStudents; }
    public long getFemaleStudents() { return femaleStudents; }
    public long getTotalDepartments() { return totalDepartments; }
    public Map<String, Long> getStudentsByDepartment() { return studentsByDepartment; }
    public Map<Integer, Long> getStudentsByYear() { return studentsByYear; }
}
