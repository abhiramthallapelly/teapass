package com.teapass.service;

import com.teapass.dto.PaymentDtos.*;
import com.teapass.entity.*;
import com.teapass.exception.BadRequestException;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.PaymentRepository;
import com.teapass.repository.SubscriptionPlanRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.SignatureException;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.UUID;

@Service
public class PaymentService {

    private static final Logger logger = LoggerFactory.getLogger(PaymentService.class);

    private final PaymentRepository paymentRepository;
    private final SubscriptionPlanRepository planRepository;
    private final SubscriptionService subscriptionService;

    @Value("${app.razorpay.key-id}")
    private String keyId;

    @Value("${app.razorpay.key-secret}")
    private String keySecret;

    @Value("${app.razorpay.currency:INR}")
    private String currency;

    @Value("${app.razorpay.mock-mode:true}")
    private boolean mockMode;

    public PaymentService(PaymentRepository paymentRepository,
                          SubscriptionPlanRepository planRepository,
                          SubscriptionService subscriptionService) {
        this.paymentRepository = paymentRepository;
        this.planRepository = planRepository;
        this.subscriptionService = subscriptionService;
    }

    @Transactional
    public OrderResponse createOrder(User customer, CreateOrderRequest request) {
        SubscriptionPlan plan = planRepository.findById(request.planId())
                .orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found"));

        if (!plan.isActive()) {
            throw new BadRequestException("Plan is currently not active.");
        }

        TeaStall stall = plan.getStall();
        if (stall.getStatus() != StallStatus.APPROVED) {
            throw new BadRequestException("Tea stall is not approved for subscriptions.");
        }

        String orderId = "order_" + (mockMode ? "mock_" : "rzp_") + UUID.randomUUID().toString().replace("-", "").substring(0, 16);

        Payment payment = new Payment();
        payment.setCustomer(customer);
        payment.setPlan(plan);
        payment.setStall(stall);
        payment.setRazorpayOrderId(orderId);
        payment.setAmount(plan.getDiscountedPrice());
        payment.setCurrency(currency);
        payment.setStatus(PaymentStatus.PENDING);
        payment.setPaymentMethod(mockMode ? "MOCK" : "RAZORPAY");
        paymentRepository.save(payment);

        return new OrderResponse(
                orderId,
                plan.getDiscountedPrice(),
                currency,
                keyId,
                plan.getId(),
                plan.getName(),
                stall.getId(),
                stall.getName(),
                mockMode
        );
    }

    @Transactional
    public PaymentResponse verifyAndActivate(User customer, VerifyPaymentRequest request) {
        Payment payment = paymentRepository.findByRazorpayOrderId(request.razorpayOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Payment order not found: " + request.razorpayOrderId()));

        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            throw new BadRequestException("This payment order has already been processed.");
        }

        // Signature validation
        if (mockMode) {
            // Mock signature verification for test mode / sandbox
            logger.info("Verifying mock payment for order {}", request.razorpayOrderId());
            payment.setRazorpayPaymentId(request.razorpayPaymentId() != null ? request.razorpayPaymentId() : "pay_mock_" + UUID.randomUUID().toString().substring(0, 12));
            payment.setRazorpaySignature(request.razorpaySignature() != null ? request.razorpaySignature() : "sig_mock_verified");
        } else {
            // Real Razorpay signature verification
            boolean valid = verifyRazorpaySignature(request.razorpayOrderId(), request.razorpayPaymentId(), request.razorpaySignature(), keySecret);
            if (!valid) {
                payment.setStatus(PaymentStatus.FAILED);
                paymentRepository.save(payment);
                throw new BadRequestException("Payment signature verification failed. Unauthorized transaction.");
            }
            payment.setRazorpayPaymentId(request.razorpayPaymentId());
            payment.setRazorpaySignature(request.razorpaySignature());
        }

        payment.setStatus(PaymentStatus.SUCCESS);

        // Activate Subscription
        Subscription subscription = subscriptionService.createSubscription(customer, payment.getPlan().getId());
        payment.setSubscription(subscription);

        payment = paymentRepository.save(payment);

        return mapToPaymentResponse(payment);
    }

    private boolean verifyRazorpaySignature(String orderId, String paymentId, String signature, String secret) {
        try {
            String data = orderId + "|" + paymentId;
            Mac sha256_HMAC = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKey = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            sha256_HMAC.init(secretKey);
            byte[] hash = sha256_HMAC.doFinal(data.getBytes(StandardCharsets.UTF_8));
            String generatedSignature = HexFormat.of().formatHex(hash);
            return generatedSignature.equals(signature);
        } catch (Exception e) {
            logger.error("Error verifying Razorpay signature: {}", e.getMessage());
            return false;
        }
    }

    public PaymentResponse mapToPaymentResponse(Payment p) {
        return new PaymentResponse(
                p.getId(),
                p.getRazorpayOrderId(),
                p.getRazorpayPaymentId(),
                p.getAmount(),
                p.getCurrency(),
                p.getStatus(),
                p.getPaymentMethod(),
                p.getPlan().getId(),
                p.getPlan().getName(),
                p.getStall().getId(),
                p.getStall().getName(),
                p.getCustomer().getId(),
                p.getCustomer().getFullName(),
                p.getSubscription() != null ? p.getSubscription().getId() : null,
                p.getCreatedAt()
        );
    }
}
