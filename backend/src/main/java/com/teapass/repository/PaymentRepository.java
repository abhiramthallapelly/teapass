package com.teapass.repository;

import com.teapass.entity.Payment;
import com.teapass.entity.PaymentStatus;
import com.teapass.entity.TeaStall;
import com.teapass.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByRazorpayOrderId(String razorpayOrderId);
    List<Payment> findByCustomerOrderByCreatedAtDesc(User customer);
    List<Payment> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<Payment> findByStallOrderByCreatedAtDesc(TeaStall stall);
    List<Payment> findByStallIdOrderByCreatedAtDesc(Long stallId);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'SUCCESS'")
    BigDecimal sumTotalPlatformRevenue();

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.stall.id = :stallId AND p.status = 'SUCCESS'")
    BigDecimal sumTotalRevenueForStall(@Param("stallId") Long stallId);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.stall.id = :stallId AND p.status = 'SUCCESS' AND p.createdAt >= :startDate AND p.createdAt <= :endDate")
    BigDecimal sumRevenueForStallBetweenDates(@Param("stallId") Long stallId,
                                             @Param("startDate") LocalDateTime startDate,
                                             @Param("endDate") LocalDateTime endDate);

    @Query("SELECT p FROM Payment p ORDER BY p.createdAt DESC")
    List<Payment> findAllRecent();
}
