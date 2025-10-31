# urls.py

from django.urls import path
from .views import (
    ExamListCreateView, ExamRetrieveUpdateDestroyView,
    QuestionListCreateView, QuestionRetrieveUpdateDestroyView,
    OptionListCreateView, OptionRetrieveUpdateDestroyView,
)

urlpatterns = [
    path('exams/', ExamListCreateView.as_view(), name='exam-list-create'),
    path('exams/<int:pk>/', ExamRetrieveUpdateDestroyView.as_view(), name='exam-detail'),

    path('questions/', QuestionListCreateView.as_view(), name='question-list-create'),
    path('questions/<int:pk>/', QuestionRetrieveUpdateDestroyView.as_view(), name='question-detail'),

    path('options/', OptionListCreateView.as_view(), name='option-list-create'),
    path('options/<int:pk>/', OptionRetrieveUpdateDestroyView.as_view(), name='option-detail'),
]
