package com.campusconnect.backend.service;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }
        user.setRole("STUDENT");
        // Store password as-is (plain text for simplicity; upgrade to BCrypt for production)
        return userRepository.save(user);
    }

    public User registerAdmin(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }
        user.setRole("ADMIN");
        return userRepository.save(user);
    }

    public User loginUser(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password!");
        }
        if ("ADMIN".equals(user.getRole())) {
            throw new RuntimeException("Please use the admin login page.");
        }
        return user;
    }

    public User loginAdmin(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found!"));
        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password!");
        }
        if (!"ADMIN".equals(user.getRole())) {
            throw new RuntimeException("Access denied. Not an admin account.");
        }
        return user;
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
