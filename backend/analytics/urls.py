from django.urls import path
from . import views

urlpatterns = [
    # SubjectPerformance
    path('subject-performances/', views.SubjectPerformanceListCreateView.as_view(), name='subjectperformance-list'),
    path('subject-performances/<int:pk>/', views.SubjectPerformanceDetailView.as_view(), name='subjectperformance-detail'),

    # DashboardStats
    path('dashboard-stats/', views.DashboardStatsListCreateView.as_view(), name='dashboardstats-list'),
    path('dashboard-stats/<int:pk>/', views.DashboardStatsDetailView.as_view(), name='dashboardstats-detail'),

    # AIInsight
    path('ai-insights/', views.AIInsightListCreateView.as_view(), name='aiinsight-list'),
    path('ai-insights/<int:pk>/', views.AIInsightDetailView.as_view(), name='aiinsight-detail'),

    # LearningStrand
    path('learning-strands/', views.LearningStrandListCreateView.as_view(), name='learningstrand-list'),
    path('learning-strands/<int:pk>/', views.LearningStrandDetailView.as_view(), name='learningstrand-detail'),

    # WeakArea
    path('weak-areas/', views.WeakAreaListCreateView.as_view(), name='weakarea-list'),
    path('weak-areas/<int:pk>/', views.WeakAreaDetailView.as_view(), name='weakarea-detail'),

    # AIRecommendation
    path('ai-recommendations/', views.AIRecommendationListCreateView.as_view(), name='airecommendation-list'),
    path('ai-recommendations/<int:pk>/', views.AIRecommendationDetailView.as_view(), name='airecommendation-detail'),

    # StudyGoal
    path('study-goals/', views.StudyGoalListCreateView.as_view(), name='studygoal-list'),
    path('study-goals/<int:pk>/', views.StudyGoalDetailView.as_view(), name='studygoal-detail'),
]
