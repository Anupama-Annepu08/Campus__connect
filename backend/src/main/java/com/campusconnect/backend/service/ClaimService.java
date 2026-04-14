package com.campusconnect.backend.service;

import com.campusconnect.backend.model.Claim;
import com.campusconnect.backend.model.Item;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.ClaimRepository;
import com.campusconnect.backend.repository.ItemRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepository;

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private UserRepository userRepository;

    // FIX: Claim starts as PENDING — item stays APPROVED until admin approves the claim
    public Claim submitClaim(Long itemId, Long userId, String message) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found!"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Claim claim = new Claim();
        claim.setItem(item);
        claim.setClaimedBy(user);
        claim.setMessage(message);
        claim.setStatus("PENDING"); // admin will approve or reject
        return claimRepository.save(claim);
    }

    // FIX: Admin approves a claim → item marked RETURNED
    public Claim approveClaim(Long claimId) {
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found!"));
        claim.setStatus("APPROVED");

        // Mark the item as RETURNED
        Item item = claim.getItem();
        item.setStatus("RETURNED");
        itemRepository.save(item);

        return claimRepository.save(claim);
    }

    // FIX: Admin rejects a claim
    public Claim rejectClaim(Long claimId) {
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found!"));
        claim.setStatus("REJECTED");
        return claimRepository.save(claim);
    }

    public List<Claim> getAllClaims() {
        return claimRepository.findAll();
    }

    // FIX: Now returns actual PENDING claims (not empty anymore)
    public List<Claim> getPendingClaims() {
        return claimRepository.findByStatus("PENDING");
    }

    public List<Claim> getMyClaims(Long userId) {
        return claimRepository.findByClaimedById(userId);
    }

    public List<Claim> getClaimsForItem(Long itemId) {
        return claimRepository.findByItemId(itemId);
    }
}
