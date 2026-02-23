from rest_framework.routers import DefaultRouter

from .views import (
    CourseEnrollmentViewSet,
    CourseLessonViewSet,
    CourseModuleViewSet,
    CourseViewSet,
    LessonProgressViewSet,
)

router = DefaultRouter()
router.register("items", CourseViewSet, basename="course")
router.register("modules", CourseModuleViewSet, basename="course-module")
router.register("lessons", CourseLessonViewSet, basename="course-lesson")
router.register("enrollments", CourseEnrollmentViewSet, basename="course-enrollment")
router.register("progress", LessonProgressViewSet, basename="course-progress")

urlpatterns = router.urls

