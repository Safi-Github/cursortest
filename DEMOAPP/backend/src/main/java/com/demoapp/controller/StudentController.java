package com.demoapp.controller;

import com.demoapp.dto.ApiResponse;
import com.demoapp.model.Student;
import com.demoapp.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {
    
    @Autowired
    private StudentService studentService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> getAllStudents() {
        try {
            List<Student> students = studentService.getAllStudents();
            return ResponseEntity.ok(ApiResponse.success("Students retrieved successfully", students));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to retrieve students: " + e.getMessage()));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> getStudentById(@PathVariable Long id) {
        try {
            return studentService.getStudentById(id)
                    .map(student -> ResponseEntity.ok(ApiResponse.success("Student retrieved successfully", student)))
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to retrieve student: " + e.getMessage()));
        }
    }
    
    @GetMapping("/studentId/{studentId}")
    public ResponseEntity<ApiResponse<Student>> getStudentByStudentId(@PathVariable String studentId) {
        try {
            return studentService.getStudentByStudentId(studentId)
                    .map(student -> ResponseEntity.ok(ApiResponse.success("Student retrieved successfully", student)))
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to retrieve student: " + e.getMessage()));
        }
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Student>> createStudent(@Valid @RequestBody Student student) {
        try {
            if (student.getStudentId() != null && studentService.existsByStudentId(student.getStudentId())) {
                return ResponseEntity.badRequest().body(ApiResponse.error("Student ID already exists"));
            }
            
            if (student.getEmail() != null && studentService.existsByEmail(student.getEmail())) {
                return ResponseEntity.badRequest().body(ApiResponse.error("Email already exists"));
            }
            
            Student createdStudent = studentService.createStudent(student);
            return ResponseEntity.ok(ApiResponse.success("Student created successfully", createdStudent));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to create student: " + e.getMessage()));
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> updateStudent(@PathVariable Long id, @Valid @RequestBody Student studentDetails) {
        try {
            Student updatedStudent = studentService.updateStudent(id, studentDetails);
            return ResponseEntity.ok(ApiResponse.success("Student updated successfully", updatedStudent));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to update student: " + e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable Long id) {
        try {
            studentService.deleteStudent(id);
            return ResponseEntity.ok(ApiResponse.success("Student deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to delete student: " + e.getMessage()));
        }
    }
    
    @GetMapping("/{id}/qr-url")
    public ResponseEntity<ApiResponse<Map<String, String>>> getStudentQrUrl(@PathVariable Long id) {
        try {
            return studentService.getStudentById(id)
                    .map(student -> {
                        String qrUrl = "http://localhost:3000/student/" + student.getStudentId();
                        Map<String, String> response = new HashMap<>();
                        response.put("qrUrl", qrUrl);
                        response.put("studentId", student.getStudentId());
                        return ResponseEntity.ok(ApiResponse.success("QR URL generated successfully", response));
                    })
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to generate QR URL: " + e.getMessage()));
        }
    }
} 