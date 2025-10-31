from rest_framework import generics, pagination, throttling, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Exam, Question, Option
from .serializers import ExamSerializer, QuestionSerializer, OptionSerializer

class StandardResultsSetPagination(pagination.PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class BurstRateThrottle(throttling.UserRateThrottle):
    scope = 'user'

class SustainedRateThrottle(throttling.UserRateThrottle):
    scope = 'sustained'


class ExamListCreateView(generics.ListCreateAPIView):
    queryset = Exam.objects.all()
    serializer_class = ExamSerializer
    pagination_class = StandardResultsSetPagination
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['title', 'date']  # adjust fields to your model
    ordering_fields = ['title', 'date']
    ordering = ['date']  # default ordering


class ExamRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Exam.objects.all()
    serializer_class = ExamSerializer
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]


class QuestionListCreateView(generics.ListCreateAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer
    pagination_class = StandardResultsSetPagination
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['exam', 'text']  # example fields
    ordering_fields = ['created_at', 'text']
    ordering = ['created_at']


class QuestionRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]


class OptionListCreateView(generics.ListCreateAPIView):
    queryset = Option.objects.all()
    serializer_class = OptionSerializer
    pagination_class = StandardResultsSetPagination
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['question', 'is_correct']  # example fields
    ordering_fields = ['id']
    ordering = ['id']


class OptionRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Option.objects.all()
    serializer_class = OptionSerializer
    throttle_classes = [BurstRateThrottle, SustainedRateThrottle]
    permission_classes = [permissions.IsAuthenticated]
