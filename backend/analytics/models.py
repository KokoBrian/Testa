from django.db import models

class SubjectPerformance(models.Model):
    exam = models.ForeignKey('exams.Exam', related_name='subject_performance', on_delete=models.CASCADE, null=True)
    teacher = models.ForeignKey('users.Teacher', related_name='subject_performance', on_delete=models.CASCADE, null=True)
    student = models.ForeignKey('users.Student', related_name='subject_distribution', on_delete=models.CASCADE, null=True)
    
    subject_name = models.CharField(max_length=100)
    average_score = models.FloatField()
    pass_rate = models.FloatField()
    change_percent = models.FloatField()
    score_percent = models.FloatField(default=0.0)
    weight_percent = models.FloatField(default=0.0)

    def __str__(self):
        return f"{self.subject_name} - {self.average_score}%"


class DashboardStats(models.Model):
    teacher = models.ForeignKey('users.Teacher', related_name='dashboard_stats', on_delete=models.CASCADE)
    active_exams = models.PositiveIntegerField()
    exams_added_this_week = models.PositiveIntegerField()
    average_score = models.FloatField()
    score_change_percent = models.FloatField()
    pending_grading = models.PositiveIntegerField()
    grading_due_days = models.PositiveIntegerField()


class AIInsight(models.Model):
    teacher = models.ForeignKey('users.Teacher', related_name='ai_insights', on_delete=models.CASCADE)
    insight_type = models.CharField(max_length=50, choices=[
        ('strength', 'Strength Identified'),
        ('improvement', 'Area for Improvement')
    ])
    message = models.TextField()

    def __str__(self):
        return f"{self.insight_type}: {self.message[:50]}..."


class LearningStrand(models.Model):
    name = models.CharField(max_length=100)
    mastery_percent = models.FloatField()

    def __str__(self):
        return f"{self.name} - {self.mastery_percent}%"


class WeakArea(models.Model):
    strand = models.ForeignKey(LearningStrand, related_name='weak_areas', on_delete=models.CASCADE)
    topic = models.CharField(max_length=100)


class AIRecommendation(models.Model):
    strand = models.ForeignKey(LearningStrand, related_name='recommendations', on_delete=models.CASCADE)
    suggestion = models.TextField()


class StudyGoal(models.Model):
    student = models.ForeignKey('users.Student', related_name='study_goals', on_delete=models.CASCADE)
    subject_group = models.CharField(max_length=100)
    current_score = models.FloatField()
    target_score = models.FloatField()

    def progress_percent(self):
        if self.target_score == 0:
            return 0
        return round((self.current_score / self.target_score) * 100, 2)

    def __str__(self):
        return f"{self.subject_group}: {self.current_score}/{self.target_score}"
