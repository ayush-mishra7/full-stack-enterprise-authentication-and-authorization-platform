package com.authx.core.config;

import com.authx.core.domain.Role;
import com.authx.core.domain.RoleName;
import com.authx.core.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final RoleRepository roleRepository;

    @Bean
    public CommandLineRunner initRoles() {
        return args -> {
            if (roleRepository.count() == 0) {
                Arrays.stream(RoleName.values()).forEach(roleName -> {
                    Role role = Role.builder()
                            .name(roleName)
                            .build();
                    roleRepository.save(role);
                    System.out.println("Seeded role: " + roleName);
                });
            }
        };
    }
}
