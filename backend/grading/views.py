from rest_framework import generics
from .models import Rubric, Criterion, ScoringLevel
from .serializers import RubricSerializer, CriterionSerializer, ScoringLevelSerializer

# Rubric Views
class RubricListCreateView(generics.ListCreateAPIView):
    queryset = Rubric.objects.all()
    serializer_class = RubricSerializer

class RubricRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Rubric.objects.all()
    serializer_class = RubricSerializer

# Criterion Views
class CriterionListCreateView(generics.ListCreateAPIView):
    queryset = Criterion.objects.all()
    serializer_class = CriterionSerializer

class CriterionRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Criterion.objects.all()
    serializer_class = CriterionSerializer

# ScoringLevel Views
class ScoringLevelListCreateView(generics.ListCreateAPIView):
    queryset = ScoringLevel.objects.all()
    serializer_class = ScoringLevelSerializer

class ScoringLevelRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ScoringLevel.objects.all()
    serializer_class = ScoringLevelSerializer


'''

Permissions (using IsAuthenticated by default, but you can customize)
Filtering (DjangoFilterBackend for field filtering)
Searching (search fields on key attributes)
Ordering (ordering by selected fields)


from rest_framework import generics, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Rubric, Criterion, ScoringLevel
from .serializers import RubricSerializer, CriterionSerializer, ScoringLevelSerializer

class RubricListCreateView(generics.ListCreateAPIView):
    queryset = Rubric.objects.all()
    serializer_class = RubricSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['name', 'total_points']  # filter by name, total_points
    search_fields = ['name', 'description']       # search in name and description
    ordering_fields = ['name', 'total_points']    # allow ordering by these fields
    ordering = ['name']                           # default ordering

class RubricRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Rubric.objects.all()
    serializer_class = RubricSerializer
    permission_classes = [permissions.IsAuthenticated]

class CriterionListCreateView(generics.ListCreateAPIView):
    queryset = Criterion.objects.all()
    serializer_class = CriterionSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['name', 'max_points']
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'max_points']
    ordering = ['name']

class CriterionRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Criterion.objects.all()
    serializer_class = CriterionSerializer
    permission_classes = [permissions.IsAuthenticated]

class ScoringLevelListCreateView(generics.ListCreateAPIView):
    queryset = ScoringLevel.objects.all()
    serializer_class = ScoringLevelSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['level_name', 'score']
    search_fields = ['level_name', 'description']
    ordering_fields = ['level_name', 'score']
    ordering = ['score']

class ScoringLevelRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ScoringLevel.objects.all()
    serializer_class = ScoringLevelSerializer
    permission_classes = [permissions.IsAuthenticated]


'''