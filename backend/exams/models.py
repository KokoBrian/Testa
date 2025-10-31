from django.db import models

class ClassGroup(models.Model):
    name = models.CharField(max_length=50)
    student_count = models.PositiveIntegerField()

    def __str__(self):
        return self.name


class Exam(models.Model):
    STATUS_CHOICES = [
        ('completed', 'Completed'),
        ('grading', 'Grading'),
        ('scheduled', 'Scheduled'),
    ]

    title = models.CharField(max_length=255)
    subject = models.CharField(max_length=100)
    form = models.CharField(max_length=50)  # e.g., "Form 1"
    duration_minutes = models.PositiveIntegerField()
    total_marks = models.PositiveIntegerField(default=0)
    class_group = models.ForeignKey(ClassGroup, related_name='exams', on_delete=models.CASCADE, null=True, blank=True)

    # Scheduling & Tracking
    date = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='scheduled')
    average_score = models.FloatField(default=0.0)
    completion_rate = models.FloatField(default=0.0)
    integrity_score = models.FloatField(default=0.0)
    avg_duration = models.FloatField(default=0.0)

    # Settings
    max_attempts = models.PositiveIntegerField(default=1)
    passing_score_percent = models.PositiveIntegerField(default=50)
    allow_calculator = models.BooleanField(default=False)
    show_results_immediately = models.BooleanField(default=False)

    # Security Settings
    enable_proctoring = models.BooleanField(default=False)
    prevent_copy_paste = models.BooleanField(default=False)
    randomize_questions = models.BooleanField(default=False)
    randomize_options = models.BooleanField(default=False)

    def __str__(self):
        return self.title


class Question(models.Model):
    SINGLE_SELECT = 'singleSelect'
    MULTI_SELECT = 'multiSelect'
    QUESTION_TYPES = [
        (SINGLE_SELECT, 'Single Select'),
        (MULTI_SELECT, 'Multi Select'),
    ]

    exam = models.ForeignKey(Exam, related_name='questions', on_delete=models.CASCADE)
    question_id = models.CharField(max_length=50, unique=True)
    text = models.TextField()
    type = models.CharField(max_length=20, choices=QUESTION_TYPES, default=SINGLE_SELECT)
    explanation = models.TextField(blank=True, null=True)
    marks = models.PositiveIntegerField(default=1)

    def __str__(self):
        return self.text


class Option(models.Model):
    question = models.ForeignKey(Question, related_name='options', on_delete=models.CASCADE)
    text = models.CharField(max_length=255)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return self.text
