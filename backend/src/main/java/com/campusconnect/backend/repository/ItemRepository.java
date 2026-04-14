package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByStatus(String status);
    List<Item> findByType(String type);
    List<Item> findByReportedById(Long userId);
    List<Item> findByStatusAndCategory(String status, String category);
}
