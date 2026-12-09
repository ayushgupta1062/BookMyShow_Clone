package com.cfs.bms.repository;

import com.cfs.bms.model.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ShowRepository extends JpaRepository<Show,Long>
{
    List<Show> findByScreenId(Long screenId);
    List<Show> findByScreenIdAndStartTimeBetween(Long screenId, LocalDateTime start, LocalDateTime end);
    List<Show> findByMovieIdAndStartTimeAfterOrderByStartTime(Long movieId, LocalDateTime now);
    List<Show> findByMovie_IdAndScreen_Theater_CityIgnoreCaseAndStartTimeAfterOrderByStartTime(
            Long movieId, String city, LocalDateTime now);

    List<Show> findByStartTimeBetween(LocalDateTime start,LocalDateTime end);


}
