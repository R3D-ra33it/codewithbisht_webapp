from rest_framework.routers import DefaultRouter

from .views import BookViewSet, ChapterViewSet, LessonViewSet

router = DefaultRouter()
router.register("items", BookViewSet, basename="book")
router.register("chapters", ChapterViewSet, basename="book-chapter")
router.register("lessons", LessonViewSet, basename="book-lesson")

urlpatterns = router.urls

