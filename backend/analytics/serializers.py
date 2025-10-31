from rest_framework import serializers
from .models import (
    SubjectPerformance,
    DashboardStats,
    AIInsight,
    LearningStrand,
    WeakArea,
    AIRecommendation,
    StudyGoal,
)


class SubjectPerformanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubjectPerformance
        fields = [
            'id',
            'exam',
            'teacher',
            'student',
            'subject_name',
            'average_score',
            'pass_rate',
            'change_percent',
            'score_percent',
            'weight_percent',
        ]


class DashboardStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DashboardStats
        fields = [
            'id',
            'teacher',
            'active_exams',
            'exams_added_this_week',
            'average_score',
            'score_change_percent',
            'pending_grading',
            'grading_due_days',
        ]


class AIInsightSerializer(serializers.ModelSerializer):
    insight_type_display = serializers.CharField(source='get_insight_type_display', read_only=True)

    class Meta:
        model = AIInsight
        fields = [
            'id',
            'teacher',
            'insight_type',
            'insight_type_display',
            'message',
        ]


class WeakAreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = WeakArea
        fields = [
            'id',
            'strand',
            'topic',
        ]


class AIRecommendationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIRecommendation
        fields = [
            'id',
            'strand',
            'suggestion',
        ]


class LearningStrandSerializer(serializers.ModelSerializer):
    weak_areas = WeakAreaSerializer(many=True, read_only=True)
    recommendations = AIRecommendationSerializer(many=True, read_only=True)

    class Meta:
        model = LearningStrand
        fields = [
            'id',
            'name',
            'mastery_percent',
            'weak_areas',
            'recommendations',
        ]


class StudyGoalSerializer(serializers.ModelSerializer):
    progress_percent = serializers.FloatField(source='progress_percent', read_only=True)

    class Meta:
        model = StudyGoal
        fields = [
            'id',
            'student',
            'subject_group',
            'current_score',
            'target_score',
            'progress_percent',
        ]
