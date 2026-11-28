package com.wedinvite;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class WedInviteApplication {
    public static void main(String[] args) {
        SpringApplication.run(WedInviteApplication.class, args);
    }
}
