package com.student.backend.service;

import com.student.backend.dto.StatsResponse;
import com.student.backend.dto.StudentRequest;
import com.student.backend.dto.StudentResponse;
import com.student.backend.entity.Student;
import com.student.backend.exception.ResourceNotFoundException;
import com.student.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public StudentResponse create(StudentRequest req) {
        if (repo.existsByRollNumber(req.getRollNumber()))
            throw new IllegalArgumentException("Roll number already exists: " + req.getRollNumber());
        if (repo.existsByEmail(req.getEmail()))
            throw new IllegalArgumentException("Email already exists: " + req.getEmail());

        return StudentResponse.from(repo.save(toEntity(new Student(), req)));
    }

    public List<StudentResponse> getAll() {
        return repo.findAll().stream().map(StudentResponse::from).toList();
    }

    public StudentResponse getById(Long id) {
        return StudentResponse.from(findOrThrow(id));
    }

    public StudentResponse update(Long id, StudentRequest req) {
        Student student = findOrThrow(id);

        if (repo.existsByRollNumberAndIdNot(req.getRollNumber(), id))
            throw new IllegalArgumentException("Roll number already exists: " + req.getRollNumber());
        if (repo.existsByEmailAndIdNot(req.getEmail(), id))
            throw new IllegalArgumentException("Email already exists: " + req.getEmail());

        return StudentResponse.from(repo.save(toEntity(student, req)));
    }

    public void delete(Long id) {
        repo.delete(findOrThrow(id));
    }

    public StatsResponse getStats() {
        List<Student> all = repo.findAll();

        long total = all.size();
        long male = all.stream().filter(s -> "Male".equalsIgnoreCase(s.getGender())).count();
        long female = all.stream().filter(s -> "Female".equalsIgnoreCase(s.getGender())).count();

        Map<String, Long> byDept = all.stream()
                .filter(s -> s.getDepartment() != null)
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()));

        Map<Integer, Long> byYear = all.stream()
                .filter(s -> s.getYear() != null)
                .collect(Collectors.groupingBy(Student::getYear, Collectors.counting()));

        return new StatsResponse(total, male, female, byDept.size(), byDept, byYear);
    }

    private Student findOrThrow(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    private Student toEntity(Student student, StudentRequest req) {
        student.setRollNumber(req.getRollNumber());
        student.setName(req.getName());
        student.setEmail(req.getEmail());
        student.setPhone(req.getPhone());
        student.setDepartment(req.getDepartment());
        student.setYear(req.getYear());
        student.setGender(req.getGender());
        return student;
    }
}
