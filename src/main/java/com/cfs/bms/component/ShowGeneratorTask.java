package com.cfs.bms.component;

import com.cfs.bms.dto.MovieDto;
import com.cfs.bms.dto.ScreenDto;
import com.cfs.bms.dto.ShowDto;
import com.cfs.bms.model.Movie;
import com.cfs.bms.repository.MovieRepository;
import com.cfs.bms.repository.ShowRepository;
import com.cfs.bms.service.ScreenService;
import com.cfs.bms.service.ShowService;
import com.cfs.bms.service.TheaterService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.List;
import java.util.stream.Collectors;

@Component
@Order(1)
@ConditionalOnProperty(name = "app.demo.seed", havingValue = "true")
public class ShowGeneratorTask implements CommandLineRunner {

    public static final ZoneId CINEMA_ZONE = ZoneId.of("Asia/Kolkata");
    private static final int DAYS = 7;

    private final MovieRepository movies;
    private final ShowRepository shows;
    private final TheaterService theaters;
    private final ScreenService screens;
    private final ShowService showService;

    public ShowGeneratorTask(MovieRepository movies, ShowRepository shows, TheaterService theaters,
            ScreenService screens, ShowService showService) {
        this.movies = movies;
        this.shows = shows;
        this.theaters = theaters;
        this.screens = screens;
        this.showService = showService;
    }

    @Override
    public void run(String... args) {
        generateDailyShows();
    }

    @Scheduled(cron = "0 0 0 * * *", zone = "Asia/Kolkata")
    public synchronized void generateDailyShows() {
        List<Movie> catalog = movies.findAll(org.springframework.data.domain.Sort.by("id"));
        if (catalog.isEmpty()) {
            return;
        }

        LocalDateTime now = LocalDateTime.now(CINEMA_ZONE);
        LocalDate today = now.toLocalDate();
        for (var theater : theaters.getAllTheaters()) {
            for (ScreenDto screen : screens.getScreensByTheaterId(theater.getId())) {
                var occupied = shows.findByScreenIdAndStartTimeBetween(screen.getId(),
                                today.atStartOfDay(), today.plusDays(DAYS).atStartOfDay()).stream()
                        .map(show -> show.getStartTime().toLocalDate())
                        .collect(Collectors.toSet());
                for (int day = 0; day < DAYS; day++) {
                    LocalDate date = today.plusDays(day);
                    LocalDateTime start = date.atTime(LocalTime.of(18, 0));
                    if (!start.isAfter(now) || occupied.contains(date)) {
                        continue;
                    }
                    Movie movie = catalog.get(Math.floorMod(date.toEpochDay() + screen.getId(), catalog.size()));
                    MovieDto match = new MovieDto();
                    match.setId(movie.getId());
                    ShowDto show = new ShowDto();
                    show.setMovie(match);
                    show.setScreen(screen);
                    show.setStartTime(start);
                    showService.creteShow(show);
                }
            }
        }
    }
}
