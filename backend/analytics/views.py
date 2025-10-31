from rest_framework import generics
from .models import (
    SubjectPerformance,
    DashboardStats,
    AIInsight,
    LearningStrand,
    WeakArea,
    AIRecommendation,
    StudyGoal
)
from .serializers import (
    SubjectPerformanceSerializer,
    DashboardStatsSerializer,
    AIInsightSerializer,
    LearningStrandSerializer,
    WeakAreaSerializer,
    AIRecommendationSerializer,
    StudyGoalSerializer
)

# SubjectPerformance Views
class SubjectPerformanceListCreateView(generics.ListCreateAPIView):
    queryset = SubjectPerformance.objects.all()
    serializer_class = SubjectPerformanceSerializer

class SubjectPerformanceDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = SubjectPerformance.objects.all()
    serializer_class = SubjectPerformanceSerializer


# DashboardStats Views
class DashboardStatsListCreateView(generics.ListCreateAPIView):
    queryset = DashboardStats.objects.all()
    serializer_class = DashboardStatsSerializer

class DashboardStatsDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = DashboardStats.objects.all()
    serializer_class = DashboardStatsSerializer


# AIInsight Views
class AIInsightListCreateView(generics.ListCreateAPIView):
    queryset = AIInsight.objects.all()
    serializer_class = AIInsightSerializer

class AIInsightDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AIInsight.objects.all()
    serializer_class = AIInsightSerializer


# LearningStrand Views
class LearningStrandListCreateView(generics.ListCreateAPIView):
    queryset = LearningStrand.objects.all()
    serializer_class = LearningStrandSerializer

class LearningStrandDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = LearningStrand.objects.all()
    serializer_class = LearningStrandSerializer


# WeakArea Views
class WeakAreaListCreateView(generics.ListCreateAPIView):
    queryset = WeakArea.objects.all()
    serializer_class = WeakAreaSerializer

class WeakAreaDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = WeakArea.objects.all()
    serializer_class = WeakAreaSerializer


# AIRecommendation Views
class AIRecommendationListCreateView(generics.ListCreateAPIView):
    queryset = AIRecommendation.objects.all()
    serializer_class = AIRecommendationSerializer

class AIRecommendationDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AIRecommendation.objects.all()
    serializer_class = AIRecommendationSerializer


# StudyGoal Views
class StudyGoalListCreateView(generics.ListCreateAPIView):
    queryset = StudyGoal.objects.all()
    serializer_class = StudyGoalSerializer

class StudyGoalDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = StudyGoal.objects.all()
    serializer_class = StudyGoalSerializer
