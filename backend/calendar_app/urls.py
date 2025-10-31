from django.urls import path
from .views import (
    TermListCreateView, TermRetrieveUpdateDestroyView,
    CalendarEventListCreateView, CalendarEventRetrieveUpdateDestroyView,
    CalendarExportListCreateView, CalendarExportRetrieveUpdateDestroyView,
)

urlpatterns = [
    path('terms/', TermListCreateView.as_view(), name='term-list-create'),
    path('terms/<int:pk>/', TermRetrieveUpdateDestroyView.as_view(), name='term-detail'),

    path('events/', CalendarEventListCreateView.as_view(), name='event-list-create'),
    path('events/<int:pk>/', CalendarEventRetrieveUpdateDestroyView.as_view(), name='event-detail'),

    path('exports/', CalendarExportListCreateView.as_view(), name='export-list-create'),
    path('exports/<int:pk>/', CalendarExportRetrieveUpdateDestroyView.as_view(), name='export-detail'),
]
