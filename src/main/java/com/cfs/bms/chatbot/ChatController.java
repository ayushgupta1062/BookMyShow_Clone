package com.cfs.bms.chatbot;

import com.cfs.bms.model.User;
import com.cfs.bms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.security.Principal;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @Autowired
    private UserRepository users;

    /**
     * Start a new chat session.
     * Returns sessionId and greeting message.
     */
    @PostMapping("/start")
    public ResponseEntity<Map<String, Object>> startSession(Principal principal) {
        Long userId = principal == null ? null : users.findByEmail(principal.getName()).map(User::getId).orElse(null);
        return ResponseEntity.ok(chatService.startSession(userId));
    }

    /**
     * Send a message and get chatbot response.
     */
    @PostMapping("/message")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatRequest request) {
        ChatMessage response = chatService.processMessage(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Get current session state (for debugging / session recovery).
     */
    @GetMapping("/session/{sessionId}")
    public ResponseEntity<?> getSession(@PathVariable String sessionId) {
        BookingContext ctx = chatService.getSession(sessionId);
        if (ctx == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(ctx);
    }
}
