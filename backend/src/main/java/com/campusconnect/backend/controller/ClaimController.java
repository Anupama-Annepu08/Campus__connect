package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Claim;
import com.campusconnect.backend.service.ClaimService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
public class ClaimController {

    @Autowired
    private ClaimService claimService;

    @PostMapping("/submit")
    public ResponseEntity<?> submitClaim(
            @RequestParam Long itemId,
            @RequestParam Long userId,
            @RequestParam String message) {
        try {
            return ResponseEntity.ok(claimService.submitClaim(itemId, userId, message));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // FIX: New endpoint — admin approves a claim (item becomes RETURNED)
    @PutMapping("/approve/{claimId}")
    public ResponseEntity<?> approveClaim(@PathVariable Long claimId) {
        try {
            return ResponseEntity.ok(claimService.approveClaim(claimId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // FIX: New endpoint — admin rejects a claim
    @PutMapping("/reject/{claimId}")
    public ResponseEntity<?> rejectClaim(@PathVariable Long claimId) {
        try {
            return ResponseEntity.ok(claimService.rejectClaim(claimId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<Claim>> getAllClaims() {
        return ResponseEntity.ok(claimService.getAllClaims());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Claim>> getPendingClaims() {
        return ResponseEntity.ok(claimService.getPendingClaims());
    }

    @GetMapping("/my/{userId}")
    public ResponseEntity<List<Claim>> getMyClaims(@PathVariable Long userId) {
        return ResponseEntity.ok(claimService.getMyClaims(userId));
    }

    @GetMapping("/item/{itemId}")
    public ResponseEntity<List<Claim>> getClaimsForItem(@PathVariable Long itemId) {
        return ResponseEntity.ok(claimService.getClaimsForItem(itemId));
    }
}
