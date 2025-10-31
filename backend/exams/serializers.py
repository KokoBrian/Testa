from rest_framework import serializers
from .models import Exam, Question, Option


class OptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Option
        fields = ['id', 'text', 'is_correct']


class QuestionSerializer(serializers.ModelSerializer):
    options = OptionSerializer(many=True, required=False)

    class Meta:
        model = Question
        fields = ['id', 'question_id', 'text', 'type', 'marks', 'explanation', 'options']

    def create(self, validated_data):
        options_data = validated_data.pop('options', [])
        question = Question.objects.create(**validated_data)
        for option_data in options_data:
            Option.objects.create(question=question, **option_data)
        return question

    def update(self, instance, validated_data):
        options_data = validated_data.pop('options', None)

        # Update question fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # Replace options if provided
        if options_data is not None:
            instance.options.all().delete()
            for option_data in options_data:
                Option.objects.create(question=instance, **option_data)

        return instance


class ExamSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, required=False)

    class Meta:
        model = Exam
        fields = [
            'id', 'title', 'subject', 'form', 'duration_minutes', 'total_marks',
            'enable_proctoring', 'prevent_copy_paste', 'randomize_questions',
            'randomize_options', 'max_attempts', 'passing_score_percent',
            'allow_calculator', 'show_results_immediately', 'questions'
        ]

    def create(self, validated_data):
        questions_data = validated_data.pop('questions', [])
        exam = Exam.objects.create(**validated_data)

        for question_data in questions_data:
            options_data = question_data.pop('options', [])
            question = Question.objects.create(exam=exam, **question_data)
            for option_data in options_data:
                Option.objects.create(question=question, **option_data)

        return exam

    def update(self, instance, validated_data):
        questions_data = validated_data.pop('questions', None)

        # Update exam fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # Replace questions if provided
        if questions_data is not None:
            instance.questions.all().delete()
            for question_data in questions_data:
                options_data = question_data.pop('options', [])
                question = Question.objects.create(exam=instance, **question_data)
                for option_data in options_data:
                    Option.objects.create(question=question, **option_data)

        return instance
