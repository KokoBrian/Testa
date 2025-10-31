from django.urls import path
from .views import (
    RubricListCreateView, RubricRetrieveUpdateDestroyView,
    CriterionListCreateView, CriterionRetrieveUpdateDestroyView,
    ScoringLevelListCreateView, ScoringLevelRetrieveUpdateDestroyView
)

urlpatterns = [
    # Rubric endpoints
    path('rubrics/', RubricListCreateView.as_view(), name='rubric-list-create'),
    path('rubrics/<int:pk>/', RubricRetrieveUpdateDestroyView.as_view(), name='rubric-detail'),

    # Criterion endpoints
    path('criteria/', CriterionListCreateView.as_view(), name='criterion-list-create'),
    path('criteria/<int:pk>/', CriterionRetrieveUpdateDestroyView.as_view(), name='criterion-detail'),

    # ScoringLevel endpoints
    path('scoringlevels/', ScoringLevelListCreateView.as_view(), name='scoringlevel-list-create'),
    path('scoringlevels/<int:pk>/', ScoringLevelRetrieveUpdateDestroyView.as_view(), name='scoringlevel-detail'),
]
