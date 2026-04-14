package com.campusconnect.backend.service;

import com.campusconnect.backend.model.Item;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.ItemRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private UserRepository userRepository;

    // FIX: Item starts as PENDING_APPROVAL — admin must approve it
    public Item reportItem(Item item, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        item.setReportedBy(user);
        item.setStatus("PENDING_APPROVAL");
        return itemRepository.save(item);
    }

    public List<Item> getApprovedItems() {
        return itemRepository.findByStatus("APPROVED");
    }

    // FIX: Now correctly fetches PENDING_APPROVAL items
    public List<Item> getPendingItems() {
        return itemRepository.findByStatus("PENDING_APPROVAL");
    }

    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    // FIX: approveItem actually changes a PENDING item to APPROVED
    public Item approveItem(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found!"));
        item.setStatus("APPROVED");
        return itemRepository.save(item);
    }

    // FIX: rejectItem changes status to REJECTED
    public Item rejectItem(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found!"));
        item.setStatus("REJECTED");
        return itemRepository.save(item);
    }

    public List<Item> getMyItems(Long userId) {
        return itemRepository.findByReportedById(userId);
    }

    public List<Item> findMatches(String title, String category) {
        return itemRepository.findByStatusAndCategory("APPROVED", category)
                .stream()
                .filter(item -> item.getTitle().toLowerCase()
                        .contains(title.toLowerCase()) ||
                        (item.getDescription() != null &&
                         item.getDescription().toLowerCase()
                        .contains(title.toLowerCase())))
                .toList();
    }
}
