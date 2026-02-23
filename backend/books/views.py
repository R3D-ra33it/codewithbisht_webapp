from rest_framework import permissions, viewsets

from accounts.permissions import IsInstructorOrAdmin

from .models import Book, Chapter, Lesson
from .serializers import (
    BookDetailSerializer,
    BookListSerializer,
    ChapterSerializer,
    LessonSerializer,
)


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.filter(is_published=True).select_related("author")
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return super().get_permissions()

    def get_serializer_class(self):
        if self.action == "list":
            return BookListSerializer
        return BookDetailSerializer

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class ChapterViewSet(viewsets.ModelViewSet):
    queryset = Chapter.objects.all().select_related("book")
    serializer_class = ChapterSerializer
    permission_classes = [IsInstructorOrAdmin]


class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all().select_related("chapter", "chapter__book")
    serializer_class = LessonSerializer
    permission_classes = [IsInstructorOrAdmin]

