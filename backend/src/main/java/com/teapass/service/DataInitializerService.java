package com.teapass.service;

import com.teapass.entity.*;
import com.teapass.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class DataInitializerService implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializerService.class);

    private final UserRepository userRepository;
    private final CustomerProfileRepository profileRepository;
    private final TeaStallRepository stallRepository;
    private final SubscriptionPlanRepository planRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final PaymentRepository paymentRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializerService(UserRepository userRepository,
                                  CustomerProfileRepository profileRepository,
                                  TeaStallRepository stallRepository,
                                  SubscriptionPlanRepository planRepository,
                                  SubscriptionRepository subscriptionRepository,
                                  RedemptionTransactionRepository redemptionRepository,
                                  PaymentRepository paymentRepository,
                                  PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.stallRepository = stallRepository;
        this.planRepository = planRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.redemptionRepository = redemptionRepository;
        this.paymentRepository = paymentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            logger.info("Database already seeded with demo data. Skipping seeding.");
            return;
        }

        logger.info("Seeding initial database data for TeaPass...");

        // 1. Super Admin
        User admin = new User(
                "admin@teapass.com",
                passwordEncoder.encode("Admin@123"),
                "Kavita Nair",
                "+91 98765 00001",
                Role.ROLE_ADMIN
        );
        userRepository.save(admin);

        // 2. Stall Owners
        User ownerSharma = new User(
                "sharma@teapass.com",
                passwordEncoder.encode("Owner@123"),
                "Ramesh Sharma",
                "+91 98200 11223",
                Role.ROLE_OWNER
        );
        userRepository.save(ownerSharma);

        User ownerGowda = new User(
                "ramesh@teapass.com",
                passwordEncoder.encode("Owner@123"),
                "Suresh Gowda",
                "+91 98450 33445",
                Role.ROLE_OWNER
        );
        userRepository.save(ownerGowda);

        User ownerGupta = new User(
                "gupta@teapass.com",
                passwordEncoder.encode("Owner@123"),
                "Mohan Gupta",
                "+91 98110 55667",
                Role.ROLE_OWNER
        );
        userRepository.save(ownerGupta);

        User ownerVerma = new User(
                "verma@teapass.com",
                passwordEncoder.encode("Owner@123"),
                "Anand Verma",
                "+91 99345 66778",
                Role.ROLE_OWNER
        );
        userRepository.save(ownerVerma);

        // 3. Customers
        User customerRahul = new User(
                "rahul@gmail.com",
                passwordEncoder.encode("Customer@123"),
                "Rahul Sharma",
                "+91 98201 99881",
                Role.ROLE_CUSTOMER
        );
        userRepository.save(customerRahul);
        profileRepository.save(new CustomerProfile(customerRahul, "Mumbai", "Bandra West, Mumbai", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"));

        User customerPriya = new User(
                "priya@gmail.com",
                passwordEncoder.encode("Customer@123"),
                "Priya Patel",
                "+91 97234 55443",
                Role.ROLE_CUSTOMER
        );
        userRepository.save(customerPriya);
        profileRepository.save(new CustomerProfile(customerPriya, "Bangalore", "Koramangala 4th Block, Bangalore", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"));

        User customerArjun = new User(
                "arjun@gmail.com",
                passwordEncoder.encode("Customer@123"),
                "Arjun Mehta",
                "+91 99887 76655",
                Role.ROLE_CUSTOMER
        );
        userRepository.save(customerArjun);
        profileRepository.save(new CustomerProfile(customerArjun, "Mumbai", "Andheri East, Mumbai", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"));

        // 4. Tea Stalls
        TeaStall stall1 = new TeaStall();
        stall1.setOwner(ownerSharma);
        stall1.setName("Sharma Chai Point");
        stall1.setTagline("Authentic Adrak & Elaichi Masala Chai Since 2012");
        stall1.setDescription("Famous Bandra tea junction loved by commuters, students, and tech professionals. Brewed with organic Assam tea leaves and freshly crushed spices.");
        stall1.setAddress("Shop 4, Hill Road, Near Bandra Station (W)");
        stall1.setCity("Mumbai");
        stall1.setState("Maharashtra");
        stall1.setPincode("400050");
        stall1.setTeaPrice(BigDecimal.valueOf(15.00));
        stall1.setImageUrl("https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=1000");
        stall1.setStatus(StallStatus.APPROVED);
        stall1.setRatingAvg(BigDecimal.valueOf(4.9));
        stall1.setTotalReviews(84);
        stall1.setOpeningTime("06:00 AM");
        stall1.setClosingTime("11:00 PM");
        stallRepository.save(stall1);

        TeaStall stall2 = new TeaStall();
        stall2.setOwner(ownerGowda);
        stall2.setName("Koramangala Tapri Express");
        stall2.setTagline("Pure Fresh Milk Filter Tea & Ginger Kadak Chai");
        stall2.setDescription("The go-to morning spot for Koramangala startup folks. Quick service, stainless steel cups, and hot chai with Osmania biscuits.");
        stall2.setAddress("80 Feet Road, 4th Block, Koramangala");
        stall2.setCity("Bangalore");
        stall2.setState("Karnataka");
        stall2.setPincode("560034");
        stall2.setTeaPrice(BigDecimal.valueOf(15.00));
        stall2.setImageUrl("https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&q=80&w=1000");
        stall2.setStatus(StallStatus.APPROVED);
        stall2.setRatingAvg(BigDecimal.valueOf(4.7));
        stall2.setTotalReviews(62);
        stall2.setOpeningTime("06:30 AM");
        stall2.setClosingTime("10:30 PM");
        stallRepository.save(stall2);

        TeaStall stall3 = new TeaStall();
        stall3.setOwner(ownerGupta);
        stall3.setName("Gupta Special Chai & Bun Maska");
        stall3.setTagline("Classic Desi Kulhad Chai in Connaught Place");
        stall3.setDescription("Earthy and rich Kulhad tea served boiling hot in baked terracotta cups. Pair it with butter bun maska for the ultimate Delhi morning ritual.");
        stall3.setAddress("Inner Circle, Block F, Connaught Place");
        stall3.setCity("New Delhi");
        stall3.setState("Delhi");
        stall3.setPincode("110001");
        stall3.setTeaPrice(BigDecimal.valueOf(20.00));
        stall3.setImageUrl("https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1000");
        stall3.setStatus(StallStatus.APPROVED);
        stall3.setRatingAvg(BigDecimal.valueOf(4.8));
        stall3.setTotalReviews(95);
        stall3.setOpeningTime("07:00 AM");
        stall3.setClosingTime("11:30 PM");
        stallRepository.save(stall3);

        TeaStall stall4 = new TeaStall();
        stall4.setOwner(ownerVerma);
        stall4.setName("Verma Cyber Tapri Corner");
        stall4.setTagline("Midnight Tech Chai & Irani Chai");
        stall4.setDescription("Located in the heart of Hitech City. Famous for slow-simmered Hyderabadi Dum Tea and Irani Chai.");
        stall4.setAddress("Opposite Cyber Towers, Phase 2, Hitech City");
        stall4.setCity("Hyderabad");
        stall4.setState("Telangana");
        stall4.setPincode("500081");
        stall4.setTeaPrice(BigDecimal.valueOf(15.00));
        stall4.setImageUrl("https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=1000");
        stall4.setStatus(StallStatus.PENDING); // Pending for admin approval demonstration
        stall4.setRatingAvg(BigDecimal.valueOf(4.6));
        stall4.setTotalReviews(28);
        stall4.setOpeningTime("05:30 AM");
        stall4.setClosingTime("12:00 AM");
        stallRepository.save(stall4);

        // 5. Subscription Plans
        SubscriptionPlan plan1 = new SubscriptionPlan(
                stall1,
                "Basic Daily Saver",
                "1 cup every day for a whole month. Ideal for the daily morning commuter.",
                30, 1, 30, BigDecimal.valueOf(450.00), BigDecimal.valueOf(420.00)
        );
        planRepository.save(plan1);

        SubscriptionPlan plan2 = new SubscriptionPlan(
                stall1,
                "Office Regular (2 Cups)",
                "2 cups daily (morning kick + evening recharge). Save ₹90 every single month.",
                60, 2, 30, BigDecimal.valueOf(900.00), BigDecimal.valueOf(810.00)
        );
        planRepository.save(plan2);

        SubscriptionPlan plan3 = new SubscriptionPlan(
                stall1,
                "Chai Lover (3 Cups)",
                "3 cups daily allowance for true chai lovers and team sharing.",
                90, 3, 30, BigDecimal.valueOf(1350.00), BigDecimal.valueOf(1170.00)
        );
        planRepository.save(plan3);

        SubscriptionPlan plan4 = new SubscriptionPlan(
                stall2,
                "Solo Chai Pass",
                "1 cup daily filter tea to energize your workday in Koramangala.",
                30, 1, 30, BigDecimal.valueOf(450.00), BigDecimal.valueOf(420.00)
        );
        planRepository.save(plan4);

        SubscriptionPlan plan5 = new SubscriptionPlan(
                stall2,
                "Team Chai Duo",
                "2 cups daily allowance for co-workers or double dose daily chai.",
                60, 2, 30, BigDecimal.valueOf(900.00), BigDecimal.valueOf(810.00)
        );
        planRepository.save(plan5);

        SubscriptionPlan plan6 = new SubscriptionPlan(
                stall3,
                "Deluxe Kulhad Pass",
                "1 authentic Kulhad chai every day in Connaught Place. Pure bliss.",
                30, 1, 30, BigDecimal.valueOf(600.00), BigDecimal.valueOf(550.00)
        );
        planRepository.save(plan6);

        // 6. Active Subscriptions
        Subscription subRahul = new Subscription();
        subRahul.setCustomer(customerRahul);
        subRahul.setStall(stall1);
        subRahul.setPlan(plan2);
        subRahul.setPassCode("TP-MUMB-4892");
        subRahul.setQrToken("TPQ-" + UUID.randomUUID().toString().replace("-", ""));
        subRahul.setTotalCredits(60);
        subRahul.setUsedCredits(14);
        subRahul.setRemainingCredits(46);
        subRahul.setDailyLimit(2);
        subRahul.setStartDate(LocalDate.now().minusDays(8));
        subRahul.setExpiryDate(LocalDate.now().plusDays(22));
        subRahul.setStatus(SubscriptionStatus.ACTIVE);
        subscriptionRepository.save(subRahul);

        Subscription subPriya = new Subscription();
        subPriya.setCustomer(customerPriya);
        subPriya.setStall(stall2);
        subPriya.setPlan(plan4);
        subPriya.setPassCode("TP-BLR-1277");
        subPriya.setQrToken("TPQ-" + UUID.randomUUID().toString().replace("-", ""));
        subPriya.setTotalCredits(30);
        subPriya.setUsedCredits(5);
        subPriya.setRemainingCredits(25);
        subPriya.setDailyLimit(1);
        subPriya.setStartDate(LocalDate.now().minusDays(5));
        subPriya.setExpiryDate(LocalDate.now().plusDays(25));
        subPriya.setStatus(SubscriptionStatus.ACTIVE);
        subscriptionRepository.save(subPriya);

        // 7. Seed Payments
        Payment pay1 = new Payment();
        pay1.setCustomer(customerRahul);
        pay1.setPlan(plan2);
        pay1.setStall(stall1);
        pay1.setSubscription(subRahul);
        pay1.setRazorpayOrderId("order_rzp_mock_1001");
        pay1.setRazorpayPaymentId("pay_rzp_mock_1001");
        pay1.setRazorpaySignature("sig_rzp_mock_1001");
        pay1.setAmount(BigDecimal.valueOf(810.00));
        pay1.setCurrency("INR");
        pay1.setStatus(PaymentStatus.SUCCESS);
        pay1.setPaymentMethod("MOCK");
        paymentRepository.save(pay1);

        Payment pay2 = new Payment();
        pay2.setCustomer(customerPriya);
        pay2.setPlan(plan4);
        pay2.setStall(stall2);
        pay2.setSubscription(subPriya);
        pay2.setRazorpayOrderId("order_rzp_mock_1002");
        pay2.setRazorpayPaymentId("pay_rzp_mock_1002");
        pay2.setRazorpaySignature("sig_rzp_mock_1002");
        pay2.setAmount(BigDecimal.valueOf(420.00));
        pay2.setCurrency("INR");
        pay2.setStatus(PaymentStatus.SUCCESS);
        pay2.setPaymentMethod("MOCK");
        paymentRepository.save(pay2);

        // 8. Seed Redemption Transactions
        RedemptionTransaction rdm1 = new RedemptionTransaction();
        rdm1.setTransactionRef("TXN-RDM-774921");
        rdm1.setSubscription(subRahul);
        rdm1.setStall(stall1);
        rdm1.setCustomer(customerRahul);
        rdm1.setRedeemedByOwner(ownerSharma);
        rdm1.setCupsRedeemed(1);
        rdm1.setCreditsBefore(48);
        rdm1.setCreditsAfter(47);
        rdm1.setRedemptionMethod(RedemptionMethod.QR_SCAN);
        rdm1.setStatus(RedemptionStatus.SUCCESS);
        rdm1.setNotes("Morning Chai");
        rdm1.setRedeemedAt(LocalDateTime.now().minusHours(4));
        redemptionRepository.save(rdm1);

        RedemptionTransaction rdm2 = new RedemptionTransaction();
        rdm2.setTransactionRef("TXN-RDM-774922");
        rdm2.setSubscription(subRahul);
        rdm2.setStall(stall1);
        rdm2.setCustomer(customerRahul);
        rdm2.setRedeemedByOwner(ownerSharma);
        rdm2.setCupsRedeemed(1);
        rdm2.setCreditsBefore(47);
        rdm2.setCreditsAfter(46);
        rdm2.setRedemptionMethod(RedemptionMethod.MANUAL_ENTRY);
        rdm2.setStatus(RedemptionStatus.SUCCESS);
        rdm2.setNotes("Evening Masala Chai");
        rdm2.setRedeemedAt(LocalDateTime.now().minusMinutes(45));
        redemptionRepository.save(rdm2);

        logger.info("Demo data seeding complete! Admin, Owners, Customers, Stalls, Plans, Subscriptions, and Redemptions initialized.");
    }
}
