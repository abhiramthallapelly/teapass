package com.teapass.repository;

import com.teapass.entity.Review;
import com.teapass.entity.TeaStall;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByStallOrderByCreatedAtDesc(TeaStall stall);
    List<Review> findByStallIdOrderByCreatedAtDesc(Long stallId);
}
