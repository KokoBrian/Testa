from django.db import models

class Response(models.Model):
    student = models.ForeignKey('users.Student', related_name='responses', on_delete=models.CASCADE)
    question = models.ForeignKey('exams.Question', related_name='responses', on_delete=models.CASCADE)
    answer_text = models.TextField()
    ai_score = models.FloatField(null=True, blank=True)
    teacher_score = models.FloatField(null=True, blank=True)
    final_score = models.FloatField(null=True, blank=True)

    CONFIDENCE_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    confidence = models.CharField(max_length=10, choices=CONFIDENCE_LEVELS, default='medium')

    STATUS_CHOICES = [
        ('auto_graded', 'Auto-Graded'),
        ('teacher_reviewed', 'Teacher Reviewed'),
        ('override_needed', 'Override Needed'),
        ('finalized', 'Finalized'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='auto_graded')
    reviewed_by_teacher = models.BooleanField(default=False)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.name} - {self.question.question_id}"


class Rubric(models.Model):
    name = models.CharField(max_length=255)
    total_points = models.PositiveIntegerField(default=0)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Criterion(models.Model):
    rubric = models.ForeignKey(Rubric, related_name='criteria', on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    max_points = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.name} ({self.max_points} pts)"


class ScoringLevel(models.Model):
    criterion = models.ForeignKey(Criterion, related_name='levels', on_delete=models.CASCADE)
    level_name = models.CharField(max_length=100)
    score = models.PositiveIntegerField()
    description = models.TextField(blank=True)

    def __str__(self):
        return f"{self.level_name} - {self.score} pts"
