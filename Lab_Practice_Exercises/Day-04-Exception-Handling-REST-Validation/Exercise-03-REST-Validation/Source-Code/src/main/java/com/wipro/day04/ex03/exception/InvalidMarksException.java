package com.wipro.day04.ex03.exception;

public class InvalidMarksException extends RuntimeException {

    public InvalidMarksException(String message) {
        super(message);
    }

    public InvalidMarksException(Integer marks) {
        super("Invalid marks: " + marks + ". Marks must be between 0 and 100.");
    }
}
