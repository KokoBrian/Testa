from rest_framework import serializers
from .models import Rubric, Criterion, ScoringLevel

class ScoringLevelSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScoringLevel
        fields = ['id', 'level_name', 'score', 'description']

class CriterionSerializer(serializers.ModelSerializer):
    levels = ScoringLevelSerializer(many=True, read_only=True)

    class Meta:
        model = Criterion
        fields = ['id', 'name', 'description', 'max_points', 'levels']

class RubricSerializer(serializers.ModelSerializer):
    criteria = CriterionSerializer(many=True, read_only=True)

    class Meta:
        model = Rubric
        fields = ['id', 'name', 'total_points', 'description', 'criteria']
