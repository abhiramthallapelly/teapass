package com.teapass.repository;

import com.teapass.entity.StallStatus;
import com.teapass.entity.TeaStall;
import com.teapass.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeaStallRepository extends JpaRepository<TeaStall, Long> {
    List<TeaStall> findByStatus(StallStatus status);
    List<TeaStall> findByOwner(User owner);
    Optional<TeaStall> findFirstByOwner(User owner);
    long countByStatus(StallStatus status);

    @Query("SELECT s FROM TeaStall s WHERE s.status = :status AND " +
           "(:city IS NULL OR LOWER(s.city) = LOWER(:city)) AND " +
           "(:search IS NULL OR LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.address) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<TeaStall> searchStalls(@Param("status") StallStatus status,
                                @Param("city") String city,
                                @Param("search") String search);

    @Query("SELECT DISTINCT s.city FROM TeaStall s WHERE s.status = 'APPROVED' ORDER BY s.city ASC")
    List<String> findDistinctApprovedCities();
}
