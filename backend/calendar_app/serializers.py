from rest_framework import serializers
from .models import Term, CalendarEvent, CalendarExport

class TermSerializer(serializers.ModelSerializer):
    class Meta:
        model = Term
        fields = ['id', 'name', 'start_date', 'end_date']

class CalendarEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarEvent
        fields = [
            'id', 'term', 'title', 'description', 'event_type',
            'priority', 'date', 'start_time', 'end_time', 'duration_minutes'
        ]

class CalendarExportSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarExport
        fields = ['id', 'exported_by', 'export_date', 'format']
