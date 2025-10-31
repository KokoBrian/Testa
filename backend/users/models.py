from django.db import models

from django.db import models

class School(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    is_active = models.BooleanField(default=True)
    subscription_plan = models.CharField(max_length=100, default='free')  # You can replace with FK later
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Student(models.Model):
    name = models.CharField(max_length=100)
    student_id = models.CharField(max_length=50, unique=True)
    current_grade = models.CharField(max_length=5)
    class_rank = models.PositiveIntegerField()
    class_size = models.PositiveIntegerField()
    daily_study_hours = models.FloatField(default=0.0)
    status = models.CharField(max_length=50, default='On Track')

    def __str__(self):
        return self.name


class Teacher(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.name
