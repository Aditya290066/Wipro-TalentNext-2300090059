package com.wipro.day04.ex01.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class InvalidMarksException extends RuntimeException {

    public InvalidMarksException(String message) {
        super(message);
    }

    public InvalidMarksException(Integer marks) {
        super("Invalid marks: " + marks + ". Marks must be between 0 and 100.");
    }
}
