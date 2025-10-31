from rest_framework import generics
from .models import Term, CalendarEvent, CalendarExport
from .serializers import TermSerializer, CalendarEventSerializer, CalendarExportSerializer


# Term Views
class TermListCreateView(generics.ListCreateAPIView):
    queryset = Term.objects.all()
    serializer_class = TermSerializer


class TermRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Term.objects.all()
    serializer_class = TermSerializer


# CalendarEvent Views
class CalendarEventListCreateView(generics.ListCreateAPIView):
    queryset = CalendarEvent.objects.all()
    serializer_class = CalendarEventSerializer


class CalendarEventRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = CalendarEvent.objects.all()
    serializer_class = CalendarEventSerializer


# CalendarExport Views
class CalendarExportListCreateView(generics.ListCreateAPIView):
    queryset = CalendarExport.objects.all()
    serializer_class = CalendarExportSerializer


class CalendarExportRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = CalendarExport.objects.all()
    serializer_class = CalendarExportSerializer
