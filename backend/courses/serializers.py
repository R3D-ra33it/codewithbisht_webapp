from rest_framework import serializers

from .models import (
    Course,
    CourseEnrollment,
    CourseLesson,
    CourseModule,
    LessonProgress,
)


class CourseLessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseLesson
        fields = [
            "id",
            "title",
            "content",
            "video_url",
            "resource_file",
            "order",
            "is_preview",
        ]


class CourseModuleSerializer(serializers.ModelSerializer):
    lessons = CourseLessonSerializer(many=True, read_only=True)

    class Meta:
        model = CourseModule
        fields = ["id", "title", "order", "lessons"]


class CourseListSerializer(serializers.ModelSerializer):
    instructor_name = serializers.CharField(
        source="instructor.get_full_name", read_only=True
    )

    class Meta:
        model = Course
        fields = [
            "id",
            "title",
            "short_description",
            "slug",
            "cover_image",
            "is_published",
            "is_paid",
            "price",
            "instructor_name",
        ]


class CourseDetailSerializer(serializers.ModelSerializer):
    modules = CourseModuleSerializer(many=True, read_only=True)
    instructor_name = serializers.CharField(
        source="instructor.get_full_name", read_only=True
    )

    class Meta:
        model = Course
        fields = "__all__"
        read_only_fields = [
            "id",
            "instructor",
            "created_at",
            "updated_at",
        ]


class CourseEnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseEnrollment
        fields = ["id", "student", "course", "progress", "is_active"]
        read_only_fields = ["id", "student", "progress"]


class LessonProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonProgress
        fields = ["id", "enrollment", "lesson", "is_completed"]
        read_only_fields = ["id", "enrollment"]

