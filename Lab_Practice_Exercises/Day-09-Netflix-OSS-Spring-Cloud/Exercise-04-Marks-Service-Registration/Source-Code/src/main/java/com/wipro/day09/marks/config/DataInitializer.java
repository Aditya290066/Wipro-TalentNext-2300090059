package com.wipro.day09.marks.config;

import com.wipro.day09.marks.entity.Marks;
import com.wipro.day09.marks.repository.MarksRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final MarksRepository marksRepository;

    public DataInitializer(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @Override
    public void run(String... args) {
        if (marksRepository.count() == 0) {
            marksRepository.saveAll(List.of(
                    new Marks(1L, 1L, 92, "A+", "FINAL"),
                    new Marks(1L, 2L, 85, "A", "FINAL"),
                    new Marks(2L, 1L, 88, "A", "FINAL"),
                    new Marks(3L, 3L, 79, "B+", "MIDTERM")
            ));
        }
    }
}
