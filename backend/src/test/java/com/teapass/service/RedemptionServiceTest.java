package com.teapass.service;

import com.teapass.dto.RedemptionDtos.ConfirmRedemptionRequest;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.RedemptionDtos.VerifyRedemptionRequest;
import com.teapass.dto.RedemptionDtos.VerifyRedemptionResponse;
import com.teapass.entity.*;
import com.teapass.exception.BadRequestException;
import com.teapass.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RedemptionServiceTest {

    @Mock
    private SubscriptionRepository subscriptionRepository;

    @Mock
    private RedemptionTransactionRepository redemptionRepository;

    @Mock
    private TeaStallRepository stallRepository;

    @Mock
    private NotificationRepository notificationRepository;

    @InjectMocks
    private RedemptionService redemptionService;

    private User owner;
    private User customer;
    private TeaStall stall;
    private SubscriptionPlan plan;
    private Subscription subscription;

    @BeforeEach
    void setUp() {
        owner = new User("sharma@teapass.com", "pass", "Ramesh Sharma", "+91 9820011223", Role.ROLE_OWNER);
        owner.setId(2L);

        customer = new User("rahul@gmail.com", "pass", "Rahul Sharma", "+91 9820199881", Role.ROLE_CUSTOMER);
        customer.setId(10L);

        stall = new TeaStall();
        stall.setId(1L);
        stall.setOwner(owner);
        stall.setName("Sharma Chai Point");
        stall.setCity("Mumbai");
        stall.setTeaPrice(BigDecimal.valueOf(15.00));
        stall.setStatus(StallStatus.APPROVED);

        plan = new SubscriptionPlan(stall, "Daily Saver", "1 cup daily", 30, 1, 30, BigDecimal.valueOf(450), BigDecimal.valueOf(420));
        plan.setId(5L);

        subscription = new Subscription();
        subscription.setId(100L);
        subscription.setCustomer(customer);
        subscription.setStall(stall);
        subscription.setPlan(plan);
        subscription.setPassCode("TP-MUMB-1234");
        subscription.setQrToken("TPQ-TEST-TOKEN");
        subscription.setTotalCredits(30);
        subscription.setUsedCredits(5);
        subscription.setRemainingCredits(25);
        subscription.setDailyLimit(1);
        subscription.setStartDate(LocalDate.now().minusDays(5));
        subscription.setExpiryDate(LocalDate.now().plusDays(25));
        subscription.setStatus(SubscriptionStatus.ACTIVE);
    }

    @Test
    @DisplayName("Should successfully verify a valid QR token")
    void verifyPass_Success() {
        when(stallRepository.findFirstByOwner(owner)).thenReturn(Optional.of(stall));
        when(subscriptionRepository.findByQrToken("TPQ-TEST-TOKEN")).thenReturn(Optional.of(subscription));
        when(redemptionRepository.countRedemptionsToday(eq(100L), any(), any())).thenReturn(0L);

        VerifyRedemptionResponse response = redemptionService.verifyPass(owner, new VerifyRedemptionRequest("TPQ-TEST-TOKEN", null));

        assertTrue(response.valid());
        assertEquals("Sharma Chai Point", response.stallName());
        assertEquals(25, response.remainingCredits());
        assertEquals(1, response.dailyLimitRemainingToday());
    }

    @Test
    @DisplayName("Should reject redemption when daily limit is reached")
    void verifyPass_DailyLimitReached() {
        when(stallRepository.findFirstByOwner(owner)).thenReturn(Optional.of(stall));
        when(subscriptionRepository.findByQrToken("TPQ-TEST-TOKEN")).thenReturn(Optional.of(subscription));
        when(redemptionRepository.countRedemptionsToday(eq(100L), any(), any())).thenReturn(1L); // daily limit is 1

        VerifyRedemptionResponse response = redemptionService.verifyPass(owner, new VerifyRedemptionRequest("TPQ-TEST-TOKEN", null));

        assertFalse(response.valid());
        assertTrue(response.message().contains("Daily limit reached"));
    }

    @Test
    @DisplayName("Should reject redemption when subscription is expired")
    void verifyPass_Expired() {
        subscription.setExpiryDate(LocalDate.now().minusDays(1)); // Expired yesterday
        when(stallRepository.findFirstByOwner(owner)).thenReturn(Optional.of(stall));
        when(subscriptionRepository.findByQrToken("TPQ-TEST-TOKEN")).thenReturn(Optional.of(subscription));

        VerifyRedemptionResponse response = redemptionService.verifyPass(owner, new VerifyRedemptionRequest("TPQ-TEST-TOKEN", null));

        assertFalse(response.valid());
        assertTrue(response.isExpired());
        assertTrue(response.message().contains("expired"));
    }

    @Test
    @DisplayName("Should deduct 1 credit atomically on confirm redemption")
    void confirmRedeem_Success() {
        when(stallRepository.findFirstByOwner(owner)).thenReturn(Optional.of(stall));
        when(subscriptionRepository.findByIdForUpdate(100L)).thenReturn(Optional.of(subscription));
        when(redemptionRepository.countRedemptionsToday(eq(100L), any(), any())).thenReturn(0L);
        when(redemptionRepository.save(any(RedemptionTransaction.class))).thenAnswer(invocation -> {
            RedemptionTransaction tx = invocation.getArgument(0);
            tx.setId(500L);
            return tx;
        });

        ConfirmRedemptionRequest request = new ConfirmRedemptionRequest(
                100L, null, null, 1, RedemptionMethod.QR_SCAN, "Morning tea"
        );

        RedemptionResponse response = redemptionService.confirmRedeem(owner, request);

        assertNotNull(response);
        assertEquals(25, response.creditsBefore());
        assertEquals(24, response.creditsAfter());
        assertEquals(24, subscription.getRemainingCredits());
        assertEquals(6, subscription.getUsedCredits());
        verify(subscriptionRepository, times(1)).save(subscription);
        verify(notificationRepository, times(1)).save(any(Notification.class));
    }

    @Test
    @DisplayName("Should throw BadRequestException if customer balance is 0")
    void confirmRedeem_ZeroBalance_Throws() {
        subscription.setRemainingCredits(0);
        when(stallRepository.findFirstByOwner(owner)).thenReturn(Optional.of(stall));
        when(subscriptionRepository.findByIdForUpdate(100L)).thenReturn(Optional.of(subscription));

        ConfirmRedemptionRequest request = new ConfirmRedemptionRequest(
                100L, null, null, 1, RedemptionMethod.QR_SCAN, null
        );

        assertThrows(BadRequestException.class, () -> redemptionService.confirmRedeem(owner, request));
    }
}
