package com.teapass.service;

import com.teapass.dto.RedemptionDtos.*;
import com.teapass.entity.*;
import com.teapass.exception.BadRequestException;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class RedemptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final TeaStallRepository stallRepository;
    private final NotificationRepository notificationRepository;

    public RedemptionService(SubscriptionRepository subscriptionRepository,
                             RedemptionTransactionRepository redemptionRepository,
                             TeaStallRepository stallRepository,
                             NotificationRepository notificationRepository) {
        this.subscriptionRepository = subscriptionRepository;
        this.redemptionRepository = redemptionRepository;
        this.stallRepository = stallRepository;
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public VerifyRedemptionResponse verifyPass(User owner, VerifyRedemptionRequest request) {
        TeaStall ownerStall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("You have not registered or activated a tea stall yet."));

        Subscription sub = null;
        if (request.qrToken() != null && !request.qrToken().trim().isEmpty()) {
            sub = subscriptionRepository.findByQrToken(request.qrToken().trim()).orElse(null);
        } else if (request.passCode() != null && !request.passCode().trim().isEmpty()) {
            sub = subscriptionRepository.findByPassCode(request.passCode().trim().toUpperCase()).orElse(null);
        }

        if (sub == null) {
            return new VerifyRedemptionResponse(
                    false, "Invalid TeaPass QR Code or Pass ID. No subscription record found.",
                    null, null, null, null, null, null, null, null, null, 0, 0, 0, 0, 0, null, false
            );
        }

        // Check stall ownership
        if (!sub.getStall().getId().equals(ownerStall.getId())) {
            return new VerifyRedemptionResponse(
                    false, "This TeaPass is for '" + sub.getStall().getName() + "'. It cannot be redeemed at your stall.",
                    sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                    sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                    sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                    sub.getRemainingCredits(), sub.getDailyLimit(), 0, 0, sub.getExpiryDate().toString(), false
            );
        }

        // Check expiration
        if (LocalDate.now().isAfter(sub.getExpiryDate())) {
            sub.setStatus(SubscriptionStatus.EXPIRED);
            subscriptionRepository.save(sub);
            return new VerifyRedemptionResponse(
                    false, "This TeaPass expired on " + sub.getExpiryDate() + ". Customer needs to renew.",
                    sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                    sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                    sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                    sub.getRemainingCredits(), sub.getDailyLimit(), 0, 0, sub.getExpiryDate().toString(), true
            );
        }

        // Check status
        if (sub.getStatus() != SubscriptionStatus.ACTIVE) {
            return new VerifyRedemptionResponse(
                    false, "This TeaPass is " + sub.getStatus() + ". Redemption not permitted.",
                    sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                    sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                    sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                    sub.getRemainingCredits(), sub.getDailyLimit(), 0, 0, sub.getExpiryDate().toString(), false
            );
        }

        // Check remaining credits
        if (sub.getRemainingCredits() <= 0) {
            sub.setStatus(SubscriptionStatus.EXHAUSTED);
            subscriptionRepository.save(sub);
            return new VerifyRedemptionResponse(
                    false, "Tea balance exhausted! 0 cups remaining on this pass.",
                    sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                    sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                    sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                    0, sub.getDailyLimit(), 0, 0, sub.getExpiryDate().toString(), false
            );
        }

        // Check daily limit
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(23, 59, 59);
        long redeemedToday = redemptionRepository.countRedemptionsToday(sub.getId(), startOfDay, endOfDay);
        int dailyRemaining = Math.max(0, sub.getDailyLimit() - (int) redeemedToday);

        if (redeemedToday >= sub.getDailyLimit()) {
            return new VerifyRedemptionResponse(
                    false, "Daily limit reached (" + sub.getDailyLimit() + " cups/day). Next cup available tomorrow.",
                    sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                    sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                    sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                    sub.getRemainingCredits(), sub.getDailyLimit(), (int) redeemedToday, 0,
                    sub.getExpiryDate().toString(), false
            );
        }

        return new VerifyRedemptionResponse(
                true, "TeaPass verified successfully! Ready to dispense tea.",
                sub.getId(), sub.getPassCode(), sub.getQrToken(), sub.getCustomer().getId(),
                sub.getCustomer().getFullName(), sub.getCustomer().getPhone(), sub.getStall().getId(),
                sub.getStall().getName(), sub.getPlan().getName(), sub.getTotalCredits(),
                sub.getRemainingCredits(), sub.getDailyLimit(), (int) redeemedToday, dailyRemaining,
                sub.getExpiryDate().toString(), false
        );
    }

    @Transactional
    public RedemptionResponse confirmRedeem(User owner, ConfirmRedemptionRequest request) {
        TeaStall ownerStall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("You have not registered or activated a tea stall yet."));

        Subscription sub = null;
        if (request.subscriptionId() != null) {
            sub = subscriptionRepository.findByIdForUpdate(request.subscriptionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Subscription not found"));
        } else if (request.qrToken() != null && !request.qrToken().trim().isEmpty()) {
            sub = subscriptionRepository.findByQrTokenForUpdate(request.qrToken().trim())
                    .orElseThrow(() -> new ResourceNotFoundException("Subscription not found for QR token"));
        } else if (request.passCode() != null && !request.passCode().trim().isEmpty()) {
            sub = subscriptionRepository.findByPassCodeForUpdate(request.passCode().trim().toUpperCase())
                    .orElseThrow(() -> new ResourceNotFoundException("Subscription not found for pass code"));
        } else {
            throw new BadRequestException("Subscription identifier is missing.");
        }

        // Ownership enforcement
        if (!sub.getStall().getId().equals(ownerStall.getId())) {
            throw new BadRequestException("Unauthorized: This subscription belongs to a different tea stall.");
        }

        int requestedCups = request.cups() != null ? request.cups() : 1;
        if (requestedCups <= 0) {
            throw new BadRequestException("Redemption amount must be at least 1 cup.");
        }

        // Status check
        if (sub.getStatus() != SubscriptionStatus.ACTIVE) {
            throw new BadRequestException("Cannot redeem. Subscription is " + sub.getStatus() + ".");
        }

        // Expiry check
        if (LocalDate.now().isAfter(sub.getExpiryDate())) {
            sub.setStatus(SubscriptionStatus.EXPIRED);
            subscriptionRepository.save(sub);
            throw new BadRequestException("Subscription has expired on " + sub.getExpiryDate() + ".");
        }

        // Balance check
        if (sub.getRemainingCredits() < requestedCups) {
            throw new BadRequestException("Insufficient balance. Customer only has " + sub.getRemainingCredits() + " cups remaining.");
        }

        // Daily limit check
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(23, 59, 59);
        long redeemedToday = redemptionRepository.countRedemptionsToday(sub.getId(), startOfDay, endOfDay);
        if (redeemedToday + requestedCups > sub.getDailyLimit()) {
            throw new BadRequestException("Daily limit exceeded. Customer can redeem at most " +
                    (sub.getDailyLimit() - redeemedToday) + " more cup(s) today.");
        }

        int creditsBefore = sub.getRemainingCredits();
        int creditsAfter = creditsBefore - requestedCups;

        sub.setRemainingCredits(creditsAfter);
        sub.setUsedCredits(sub.getUsedCredits() + requestedCups);
        if (creditsAfter == 0) {
            sub.setStatus(SubscriptionStatus.EXHAUSTED);
        }
        subscriptionRepository.save(sub);

        // Record transaction
        RedemptionTransaction tx = new RedemptionTransaction();
        tx.setTransactionRef("TXN-RDM-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        tx.setSubscription(sub);
        tx.setStall(sub.getStall());
        tx.setCustomer(sub.getCustomer());
        tx.setRedeemedByOwner(owner);
        tx.setCupsRedeemed(requestedCups);
        tx.setCreditsBefore(creditsBefore);
        tx.setCreditsAfter(creditsAfter);
        tx.setRedemptionMethod(request.method() != null ? request.method() : RedemptionMethod.QR_SCAN);
        tx.setStatus(RedemptionStatus.SUCCESS);
        tx.setNotes(request.notes());
        tx = redemptionRepository.save(tx);

        // Notify customer
        Notification notification = new Notification(
                sub.getCustomer(),
                "Tea Redeemed! ☕",
                "You redeemed " + requestedCups + " cup(s) of tea at " + sub.getStall().getName() +
                        ". Remaining balance: " + creditsAfter + " cups.",
                "REDEMPTION"
        );
        notificationRepository.save(notification);

        return mapToRedemptionResponse(tx);
    }

    public RedemptionResponse mapToRedemptionResponse(RedemptionTransaction r) {
        return new RedemptionResponse(
                r.getId(),
                r.getTransactionRef(),
                r.getSubscription().getId(),
                r.getSubscription().getPassCode(),
                r.getStall().getId(),
                r.getStall().getName(),
                r.getCustomer().getId(),
                r.getCustomer().getFullName(),
                r.getCupsRedeemed(),
                r.getCreditsBefore(),
                r.getCreditsAfter(),
                r.getRedemptionMethod(),
                r.getStatus(),
                r.getNotes(),
                r.getRedeemedAt()
        );
    }
}
