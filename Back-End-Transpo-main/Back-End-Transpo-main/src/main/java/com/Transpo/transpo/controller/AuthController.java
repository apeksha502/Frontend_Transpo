// package com.Transpo.transpo.controller;

// import com.Transpo.transpo.model.User;
// import com.Transpo.transpo.repository.UserRepository;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.stereotype.Controller;
// import org.springframework.ui.Model;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.http.ResponseEntity;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;

// import java.util.Map;

// @RestController
// @RequestMapping("/auth")


// public class AuthController {

//     private static final Logger log = LoggerFactory.getLogger(AuthController.class);

//     private final UserRepository userRepo;
//     private final BCryptPasswordEncoder encoder;

//     public AuthController(UserRepository userRepo, BCryptPasswordEncoder encoder) {
//         this.userRepo = userRepo;
//         this.encoder = encoder;
//     }

//     @PostMapping("/register")
//     public ResponseEntity<?> register(@RequestBody User incoming){
//         log.info("Register request for username={}", incoming == null ? null : incoming.getUsername());
//         if (incoming.getUsername()== null|| incoming.getPassword()==null) {
//            log.warn("Registration failed: missing username or password");
//            return ResponseEntity.badRequest().body(Map.of("error","username and password required"));
//         }
//         if (userRepo.findByUsername(incoming.getUsername()).isPresent()) {
//            log.warn("Registration failed: username {} already exists", incoming.getUsername());
//            return ResponseEntity.badRequest().body(Map.of("error","username exists")); 
//         }
//         User u = new User();
//         u.setUsername(incoming.getUsername());
//         u.setPassword(encoder.encode(incoming.getPassword()));
//         u.setRole("USER");
//         userRepo.save(u);
//         log.info("User registered: {}", u.getUsername());
//         return ResponseEntity.ok(Map.of("message","registered"));
//     }

//     @GetMapping("/whoami")
//     public ResponseEntity<?> whoami(@org.springframework.security.core.annotation.AuthenticationPrincipal org.springframework.security.core.userdetails.User user) {
//         if(user == null){
//             log.debug("whoami called but no authenticated principal");
//             return ResponseEntity.status(401).body(Map.of("authenticated",false));
//         }
//         log.debug("whoami for user={}", user.getUsername());
//         return ResponseEntity.ok(Map.of("authenticated",true,"username",user.getUsername()));
//     }
    
// }
