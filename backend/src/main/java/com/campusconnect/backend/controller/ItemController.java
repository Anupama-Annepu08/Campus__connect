package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Item;
import com.campusconnect.backend.service.ItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    @Autowired
    private ItemService itemService;

    @PostMapping("/report/{userId}")
    public ResponseEntity<?> reportItem(@RequestBody Item item, @PathVariable Long userId) {
        try {
            return ResponseEntity.ok(itemService.reportItem(item, userId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/approved")
    public ResponseEntity<List<Item>> getApprovedItems() {
        return ResponseEntity.ok(itemService.getApprovedItems());
    }

    @GetMapping("/all")
    public ResponseEntity<List<Item>> getAllItems() {
        return ResponseEntity.ok(itemService.getAllItems());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Item>> getPendingItems() {
        return ResponseEntity.ok(itemService.getPendingItems());
    }

    @PutMapping("/approve/{itemId}")
    public ResponseEntity<?> approveItem(@PathVariable Long itemId) {
        try {
            return ResponseEntity.ok(itemService.approveItem(itemId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/reject/{itemId}")
    public ResponseEntity<?> rejectItem(@PathVariable Long itemId) {
        try {
            return ResponseEntity.ok(itemService.rejectItem(itemId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/my/{userId}")
    public ResponseEntity<List<Item>> getMyItems(@PathVariable Long userId) {
        return ResponseEntity.ok(itemService.getMyItems(userId));
    }

    @GetMapping("/match")
    public ResponseEntity<List<Item>> findMatches(
            @RequestParam String title,
            @RequestParam String category) {
        return ResponseEntity.ok(itemService.findMatches(title, category));
    }
}
