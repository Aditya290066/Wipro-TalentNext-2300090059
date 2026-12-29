package com.wipro.day07.monolith.marks;

import com.wipro.day07.monolith.course.Course;
import com.wipro.day07.monolith.course.CourseService;
import com.wipro.day07.monolith.exception.ResourceNotFoundException;
import com.wipro.day07.monolith.student.Student;
import com.wipro.day07.monolith.student.StudentService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    @Transactional(readOnly = true)
    public List<Marks> findAll() {
        return marksRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Marks findById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks record not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Marks> findByStudentId(Long studentId) {
        studentService.findById(studentId);
        return marksRepository.findByStudentId(studentId);
    }

    @Transactional(readOnly = true)
    public List<Marks> findByCourseId(Long courseId) {
        courseService.findById(courseId);
        return marksRepository.findByCourseId(courseId);
    }

    public Marks create(MarksRequest request) {
        Student student = studentService.findById(request.studentId());
        Course course = courseService.findById(request.courseId());
        Marks marks = new Marks(student, course, request.score(), calculateGrade(request.score()), request.examType());
        return marksRepository.save(marks);
    }

    public Marks update(Long id, MarksRequest request) {
        Marks existing = findById(id);
        Student student = studentService.findById(request.studentId());
        Course course = courseService.findById(request.courseId());
        existing.setStudent(student);
        existing.setCourse(course);
        existing.setScore(request.score());
        existing.setGrade(calculateGrade(request.score()));
        existing.setExamType(request.examType());
        return marksRepository.save(existing);
    }

    public void delete(Long id) {
        Marks existing = findById(id);
        marksRepository.delete(existing);
    }

    public static String calculateGrade(int score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B+";
        if (score >= 60) return "B";
        if (score >= 50) return "C";
        return "F";
    }
}
