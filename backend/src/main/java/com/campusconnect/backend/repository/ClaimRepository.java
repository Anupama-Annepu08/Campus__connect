package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByStatus(String status);
    List<Claim> findByClaimedById(Long userId);
    List<Claim> findByItemId(Long itemId);
}
