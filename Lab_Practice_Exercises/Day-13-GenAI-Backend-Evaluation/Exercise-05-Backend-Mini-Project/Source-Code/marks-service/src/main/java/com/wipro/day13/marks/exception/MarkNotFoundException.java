package com.wipro.day13.marks.exception;

public class MarkNotFoundException extends RuntimeException {
    public MarkNotFoundException(String message) {
        super(message);
    }
}
