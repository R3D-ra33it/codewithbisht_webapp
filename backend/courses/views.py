from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsInstructorOrAdmin

from .models import (
    Course,
    CourseEnrollment,
    CourseLesson,
    CourseModule,
    LessonProgress,
)
from .serializers import (
    CourseDetailSerializer,
    CourseEnrollmentSerializer,
    CourseLessonSerializer,
    CourseListSerializer,
    CourseModuleSerializer,
    LessonProgressSerializer,
)


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.filter(is_published=True).select_related(
        "instructor"
    )
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return super().get_permissions()

    def get_serializer_class(self):
        if self.action == "list":
            return CourseListSerializer
        return CourseDetailSerializer

    def perform_create(self, serializer):
        serializer.save(instructor=self.request.user)


class CourseModuleViewSet(viewsets.ModelViewSet):
    queryset = CourseModule.objects.all().select_related("course")
    serializer_class = CourseModuleSerializer
    permission_classes = [IsInstructorOrAdmin]


class CourseLessonViewSet(viewsets.ModelViewSet):
    queryset = CourseLesson.objects.all().select_related("module", "module__course")
    serializer_class = CourseLessonSerializer
    permission_classes = [IsInstructorOrAdmin]


class CourseEnrollmentViewSet(viewsets.ModelViewSet):
    serializer_class = CourseEnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CourseEnrollment.objects.filter(student=self.request.user).select_related(
            "course"
        )

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)


class LessonProgressViewSet(viewsets.ModelViewSet):
    serializer_class = LessonProgressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return LessonProgress.objects.filter(
            enrollment__student=self.request.user
        ).select_related("lesson", "enrollment", "lesson__module")

    @action(detail=False, methods=["post"])
    def complete(self, request):
        enrollment_id = request.data.get("enrollment_id")
        lesson_id = request.data.get("lesson_id")
        if not enrollment_id or not lesson_id:
            return Response(
                {"detail": "enrollment_id and lesson_id required."}, status=400
            )
        enrollment = CourseEnrollment.objects.filter(
            id=enrollment_id, student=request.user
        ).first()
        if not enrollment:
            return Response({"detail": "Enrollment not found."}, status=404)
        lesson = CourseLesson.objects.filter(id=lesson_id).first()
        if not lesson:
            return Response({"detail": "Lesson not found."}, status=404)
        progress, _ = LessonProgress.objects.get_or_create(
            enrollment=enrollment, lesson=lesson
        )
        progress.is_completed = True
        progress.save()
        serializer = LessonProgressSerializer(progress)
        return Response(serializer.data)

