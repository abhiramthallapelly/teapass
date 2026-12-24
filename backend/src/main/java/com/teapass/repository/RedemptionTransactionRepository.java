package com.teapass.repository;

import com.teapass.entity.RedemptionTransaction;
import com.teapass.entity.Subscription;
import com.teapass.entity.TeaStall;
import com.teapass.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface RedemptionTransactionRepository extends JpaRepository<RedemptionTransaction, Long> {

    List<RedemptionTransaction> findByCustomerOrderByRedeemedAtDesc(User customer);
    List<RedemptionTransaction> findByCustomerIdOrderByRedeemedAtDesc(Long customerId);

    List<RedemptionTransaction> findByStallOrderByRedeemedAtDesc(TeaStall stall);
    List<RedemptionTransaction> findByStallIdOrderByRedeemedAtDesc(Long stallId);

    List<RedemptionTransaction> findBySubscriptionOrderByRedeemedAtDesc(Subscription subscription);

    @Query("SELECT COUNT(r) FROM RedemptionTransaction r WHERE r.subscription.id = :subscriptionId AND r.status = 'SUCCESS' AND r.redeemedAt >= :startOfDay AND r.redeemedAt <= :endOfDay")
    long countRedemptionsToday(@Param("subscriptionId") Long subscriptionId,
                               @Param("startOfDay") LocalDateTime startOfDay,
                               @Param("endOfDay") LocalDateTime endOfDay);

    @Query("SELECT COALESCE(SUM(r.cupsRedeemed), 0) FROM RedemptionTransaction r WHERE r.stall.id = :stallId AND r.status = 'SUCCESS' AND r.redeemedAt >= :startOfDay AND r.redeemedAt <= :endOfDay")
    long sumCupsRedeemedTodayForStall(@Param("stallId") Long stallId,
                                      @Param("startOfDay") LocalDateTime startOfDay,
                                      @Param("endOfDay") LocalDateTime endOfDay);

    @Query("SELECT COALESCE(SUM(r.cupsRedeemed), 0) FROM RedemptionTransaction r WHERE r.customer.id = :customerId AND r.status = 'SUCCESS'")
    long sumTotalCupsRedeemedByCustomer(@Param("customerId") Long customerId);

    @Query("SELECT r FROM RedemptionTransaction r ORDER BY r.redeemedAt DESC")
    List<RedemptionTransaction> findAllRecent();
}
