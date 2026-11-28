package com.wedinvite.wishes;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WeddingWishRepository extends JpaRepository<WeddingWish, Long> {
    List<WeddingWish> findAllByApprovedTrueOrderByCreatedAtDesc();
    List<WeddingWish> findAllByOrderByCreatedAtDesc();
}
