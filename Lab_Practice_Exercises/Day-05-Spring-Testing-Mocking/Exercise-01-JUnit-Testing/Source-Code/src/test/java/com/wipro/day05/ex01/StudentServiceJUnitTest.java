package com.wipro.day05.ex01;

import com.wipro.day05.ex01.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class StudentServiceJUnitTest {

    private StudentService studentService;

    @BeforeEach
    void setUp() {
        // Pure unit test: no repository or Spring context needed for grade/pass calculations
        studentService = new StudentService(null);
    }

    @Test
    @DisplayName("calculateGrade returns expected letter grades across all score bands")
    void shouldCalculateExpectedGrades() {
        assertAll(
                () -> assertEquals("A+", studentService.calculateGrade(95)),
                () -> assertEquals("A", studentService.calculateGrade(85)),
                () -> assertEquals("B", studentService.calculateGrade(75)),
                () -> assertEquals("C", studentService.calculateGrade(62)),
                () -> assertEquals("D", studentService.calculateGrade(40)),
                () -> assertEquals("F", studentService.calculateGrade(39))
        );
    }

    @Test
    @DisplayName("isPassing returns true for marks >= 40 and false below 40")
    void shouldEvaluatePassingStatus() {
        assertTrue(studentService.isPassing(40));
        assertTrue(studentService.isPassing(100));
        assertFalse(studentService.isPassing(39));
        assertFalse(studentService.isPassing(0));
    }

    @Test
    @DisplayName("calculateGrade throws IllegalArgumentException for negative marks")
    void shouldThrowExceptionForNegativeMarks() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> studentService.calculateGrade(-1));
        assertEquals("Marks must be between 0 and 100", ex.getMessage());
    }

    @Test
    @DisplayName("calculateGrade throws IllegalArgumentException for marks above 100")
    void shouldThrowExceptionForMarksAbove100() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> studentService.calculateGrade(101));
        assertEquals("Marks must be between 0 and 100", ex.getMessage());
    }

    @Test
    @DisplayName("isPassing rejects out-of-range marks")
    void shouldRejectOutOfRangeMarksInIsPassing() {
        assertThrows(IllegalArgumentException.class, () -> studentService.isPassing(-10));
        assertThrows(IllegalArgumentException.class, () -> studentService.isPassing(150));
    }
}
