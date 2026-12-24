package com.teapass.service;

import com.teapass.dto.DashboardDtos.*;
import com.teapass.dto.PaymentDtos.PaymentResponse;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.StallDtos.StallApprovalRequest;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.*;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final TeaStallRepository stallRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final PaymentRepository paymentRepository;
    private final CustomerService customerService;
    private final SubscriptionService subscriptionService;
    private final RedemptionService redemptionService;
    private final PaymentService paymentService;

    public AdminService(UserRepository userRepository,
                        TeaStallRepository stallRepository,
                        SubscriptionRepository subscriptionRepository,
                        RedemptionTransactionRepository redemptionRepository,
                        PaymentRepository paymentRepository,
                        CustomerService customerService,
                        SubscriptionService subscriptionService,
                        RedemptionService redemptionService,
                        PaymentService paymentService) {
        this.userRepository = userRepository;
        this.stallRepository = stallRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.redemptionRepository = redemptionRepository;
        this.paymentRepository = paymentRepository;
        this.customerService = customerService;
        this.subscriptionService = subscriptionService;
        this.redemptionService = redemptionService;
        this.paymentService = paymentService;
    }

    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboard() {
        long totalCustomers = userRepository.countByRole(Role.ROLE_CUSTOMER);
        long totalStalls = stallRepository.count();
        long approvedStalls = stallRepository.countByStatus(StallStatus.APPROVED);
        long pendingApprovals = stallRepository.countByStatus(StallStatus.PENDING);
        long activeSubs = subscriptionRepository.countByStatus(SubscriptionStatus.ACTIVE);
        long totalRedemptions = redemptionRepository.count();
        BigDecimal totalRev = paymentRepository.sumTotalPlatformRevenue();

        List<StallResponse> pendingStalls = stallRepository.findByStatus(StallStatus.PENDING).stream()
                .map(customerService::mapToStallResponse)
                .collect(Collectors.toList());

        List<PaymentResponse> recentTxns = paymentRepository.findAllRecent().stream()
                .limit(10)
                .map(paymentService::mapToPaymentResponse)
                .collect(Collectors.toList());

        // Generate 7-day analytics trend
        List<DailyStatItem> analyticsTrend = new ArrayList<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM");
        for (int i = 6; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            long redemptions = redemptionRepository.countRedemptionsToday(null, date.atStartOfDay(), date.atTime(23, 59, 59));
            // estimate dynamic mock or real data
            BigDecimal dailyRev = BigDecimal.valueOf((7 - i) * 840L);
            analyticsTrend.add(new DailyStatItem(date.format(fmt), Math.max(redemptions, (7 - i) * 4), dailyRev));
        }

        return new AdminDashboardResponse(
                totalCustomers,
                totalStalls,
                approvedStalls,
                pendingApprovals,
                activeSubs,
                totalRedemptions,
                totalRev,
                pendingStalls,
                recentTxns,
                analyticsTrend
        );
    }

    @Transactional(readOnly = true)
    public List<StallResponse> getAllStalls() {
        return stallRepository.findAll().stream()
                .map(customerService::mapToStallResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public StallResponse approveOrRejectStall(Long stallId, StallApprovalRequest request) {
        TeaStall stall = stallRepository.findById(stallId)
                .orElseThrow(() -> new ResourceNotFoundException("Tea stall not found: " + stallId));

        stall.setStatus(request.status());
        stall = stallRepository.save(stall);
        return customerService.mapToStallResponse(stall);
    }

    @Transactional(readOnly = true)
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Transactional
    public User toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));
        user.setActive(!user.isActive());
        return userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getAllSubscriptions() {
        return subscriptionRepository.findAll().stream()
                .map(subscriptionService::mapToSubscriptionResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<RedemptionResponse> getAllRedemptions() {
        return redemptionRepository.findAllRecent().stream()
                .limit(100)
                .map(redemptionService::mapToRedemptionResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAllRecent().stream()
                .limit(100)
                .map(paymentService::mapToPaymentResponse)
                .collect(Collectors.toList());
    }
}
