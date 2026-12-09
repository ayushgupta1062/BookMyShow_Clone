package com.cfs.bms.component;

import com.cfs.bms.model.User;
import com.cfs.bms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminProvisioner implements CommandLineRunner {

    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final String email;
    private final String password;

    public AdminProvisioner(UserRepository users, PasswordEncoder passwordEncoder,
            @Value("${app.admin.email}") String email, @Value("${app.admin.password}") String password) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(String... args) {
        if (email.isBlank() || password.isBlank()) {
            return;
        }
        User admin = users.findByEmail(email).orElseGet(User::new);
        if (admin.getId() == null) {
            admin.setName("Cinema Admin");
            admin.setEmail(email);
            admin.setPhoneNumber("");
        } else if (!"ROLE_ADMIN".equals(admin.getRole())) {
            throw new IllegalStateException("ADMIN_EMAIL must belong to a new account or an existing administrator");
        }
        if (admin.getId() == null || !passwordEncoder.matches(password, admin.getPassword())) {
            admin.setPassword(passwordEncoder.encode(password));
            admin.setRole("ROLE_ADMIN");
            users.save(admin);
        }
    }
}
