package com.Reddit.Reddit.App.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Reddit.Reddit.App.dto.LoginRequest;
import com.Reddit.Reddit.App.dto.RegisterRequest;
import com.Reddit.Reddit.App.model.User;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private List<User> users = new ArrayList<>();

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request) {

        boolean exists = users.stream().anyMatch(u ->
            u.getUsername().equalsIgnoreCase(request.getUsername()) ||
            u.getEmail().equalsIgnoreCase(request.getEmail())
        );

        if (exists) {
            return ResponseEntity.badRequest().body("El usuario o email ya existen");
        }

        User newUser = new User(request.getUsername(), request.getEmail(), request.getPassword());
        users.add(newUser);

        return ResponseEntity.ok("Usuario registrado correctamente: " + newUser.getUsername());
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {
        User user = users.stream()
            .filter(u -> u.getUsername().equalsIgnoreCase(request.getUsernameOrEmail()) ||
                         u.getEmail().equalsIgnoreCase(request.getUsernameOrEmail()))
            .findFirst()
            .orElse(null);

        if (user == null) {
            return ResponseEntity.status(401).body("Usuario no encontrado");
        }

        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(401).body("Contraseña incorrecta");
        }

        return ResponseEntity.ok("Login exitoso de: " + user.getUsername());
    }
}
