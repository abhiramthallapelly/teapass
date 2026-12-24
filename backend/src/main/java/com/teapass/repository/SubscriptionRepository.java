package com.teapass.repository;

import com.teapass.entity.Subscription;
import com.teapass.entity.SubscriptionStatus;
import com.teapass.entity.TeaStall;
import com.teapass.entity.User;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    List<Subscription> findByCustomerOrderByCreatedAtDesc(User customer);
    List<Subscription> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    Optional<Subscription> findFirstByCustomerAndStatus(User customer, SubscriptionStatus status);
    Optional<Subscription> findFirstByCustomerIdAndStatus(Long customerId, SubscriptionStatus status);

    List<Subscription> findByStallOrderByCreatedAtDesc(TeaStall stall);
    List<Subscription> findByStallIdOrderByCreatedAtDesc(Long stallId);

    Optional<Subscription> findByPassCode(String passCode);
    Optional<Subscription> findByQrToken(String qrToken);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM Subscription s WHERE s.id = :id")
    Optional<Subscription> findByIdForUpdate(@Param("id") Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM Subscription s WHERE s.qrToken = :qrToken")
    Optional<Subscription> findByQrTokenForUpdate(@Param("qrToken") String qrToken);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM Subscription s WHERE s.passCode = :passCode")
    Optional<Subscription> findByPassCodeForUpdate(@Param("passCode") String passCode);

    long countByStatus(SubscriptionStatus status);
    long countByStallAndStatus(TeaStall stall, SubscriptionStatus status);
    long countByStallIdAndStatus(Long stallId, SubscriptionStatus status);

    List<Subscription> findByStatusAndExpiryDateBefore(SubscriptionStatus status, LocalDate date);

    boolean existsByCustomerAndStallAndStatus(User customer, TeaStall stall, SubscriptionStatus status);
}
