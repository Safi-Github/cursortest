package com.usercard.controller;

import com.google.zxing.WriterException;
import com.usercard.model.User;
import com.usercard.service.QRCodeService;
import com.usercard.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private QRCodeService qrCodeService;
    
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        Optional<User> user = userService.getUserById(id);
        return user.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.saveUser(user);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        try {
            User updatedUser = userService.updateUser(id, userDetails);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/{id}/qrcode")
    public ResponseEntity<Map<String, Object>> getUserWithQRCode(@PathVariable Long id) {
        Optional<User> userOptional = userService.getUserById(id);
        
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            Map<String, Object> response = new HashMap<>();
            
            try {
                String qrCodeBase64 = qrCodeService.generateUserQRCode(id);
                response.put("user", user);
                response.put("qrCode", "data:image/png;base64," + qrCodeBase64);
                return ResponseEntity.ok(response);
            } catch (WriterException | IOException e) {
                response.put("error", "Failed to generate QR code");
                return ResponseEntity.internalServerError().body(response);
            }
        }
        
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/{id}/card")
    public ResponseEntity<Map<String, Object>> getUserCard(@PathVariable Long id) {
        return getUserWithQRCode(id);
    }
}