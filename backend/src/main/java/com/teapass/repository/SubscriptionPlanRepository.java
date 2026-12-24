package com.teapass.repository;

import com.teapass.entity.SubscriptionPlan;
import com.teapass.entity.TeaStall;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubscriptionPlanRepository extends JpaRepository<SubscriptionPlan, Long> {
    List<SubscriptionPlan> findByStallAndActiveTrue(TeaStall stall);
    List<SubscriptionPlan> findByStallIdAndActiveTrue(Long stallId);
    List<SubscriptionPlan> findByStall(TeaStall stall);
    List<SubscriptionPlan> findByStallId(Long stallId);
}
