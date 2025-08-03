package com.demoapp.config;

import com.demoapp.model.Student;
import com.demoapp.model.User;
import com.demoapp.repository.StudentRepository;
import com.demoapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Initialize default user
        if (userRepository.count() == 0) {
            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setEmail("admin@demoapp.com");
            adminUser.setRole("ADMIN");
            userRepository.save(adminUser);
            
            User user = new User();
            user.setUsername("user");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setEmail("user@demoapp.com");
            user.setRole("USER");
            userRepository.save(user);
        }
        
        // Initialize sample students
        if (studentRepository.count() == 0) {
            Student student1 = new Student();
            student1.setFirstName("John");
            student1.setLastName("Doe");
            student1.setStudentId("STU001");
            student1.setEmail("john.doe@university.edu");
            student1.setPhone("+1-555-0101");
            student1.setDateOfBirth(LocalDate.of(2000, 5, 15));
            student1.setAddress("123 Main St, City, State 12345");
            student1.setDepartment("Computer Science");
            student1.setCourse("Bachelor of Science");
            student1.setEnrollmentYear(2022);
            studentRepository.save(student1);
            
            Student student2 = new Student();
            student2.setFirstName("Jane");
            student2.setLastName("Smith");
            student2.setStudentId("STU002");
            student2.setEmail("jane.smith@university.edu");
            student2.setPhone("+1-555-0102");
            student2.setDateOfBirth(LocalDate.of(1999, 8, 22));
            student2.setAddress("456 Oak Ave, City, State 12345");
            student2.setDepartment("Mathematics");
            student2.setCourse("Bachelor of Arts");
            student2.setEnrollmentYear(2021);
            studentRepository.save(student2);
            
            Student student3 = new Student();
            student3.setFirstName("Michael");
            student3.setLastName("Johnson");
            student3.setStudentId("STU003");
            student3.setEmail("michael.johnson@university.edu");
            student3.setPhone("+1-555-0103");
            student3.setDateOfBirth(LocalDate.of(2001, 3, 10));
            student3.setAddress("789 Pine Rd, City, State 12345");
            student3.setDepartment("Physics");
            student3.setCourse("Bachelor of Science");
            student3.setEnrollmentYear(2023);
            studentRepository.save(student3);
        }
    }
} 