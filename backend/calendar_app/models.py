from django.db import models

class Term(models.Model):
    name = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return self.name


class CalendarEvent(models.Model):
    EVENT_TYPES = [
        ('exam', 'Exam'),
        ('assignment', 'Assignment'),
        ('holiday', 'Holiday'),
        ('meeting', 'Meeting'),
        ('activity', 'Activity'),
    ]

    PRIORITY_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]

    term = models.ForeignKey(Term, related_name='events', on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    event_type = models.CharField(max_length=50, choices=EVENT_TYPES)
    priority = models.CharField(max_length=10, choices=PRIORITY_LEVELS, default='medium')
    date = models.DateField()
    start_time = models.TimeField(null=True, blank=True)
    end_time = models.TimeField(null=True, blank=True)
    duration_minutes = models.PositiveIntegerField(null=True, blank=True)

    def __str__(self):
        return f"{self.title} ({self.event_type})"


class CalendarExport(models.Model):
    exported_by = models.CharField(max_length=100)
    export_date = models.DateTimeField(auto_now_add=True)
    format = models.CharField(max_length=20, default='PDF')

    def __str__(self):
        return f"Exported on {self.export_date.strftime('%Y-%m-%d %H:%M')}"
