from rest_framework import permissions, viewsets

from accounts.permissions import IsInstructorOrAdmin

from .models import BlogCategory, BlogPost, BlogTag
from .serializers import (
    BlogCategorySerializer,
    BlogPostDetailSerializer,
    BlogPostListSerializer,
    BlogTagSerializer,
)


class BlogCategoryViewSet(viewsets.ModelViewSet):
    queryset = BlogCategory.objects.all()
    serializer_class = BlogCategorySerializer
    permission_classes = [IsInstructorOrAdmin]


class BlogTagViewSet(viewsets.ModelViewSet):
    queryset = BlogTag.objects.all()
    serializer_class = BlogTagSerializer
    permission_classes = [IsInstructorOrAdmin]


class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = (
        BlogPost.objects.filter(status=BlogPost.Status.PUBLISHED)
        .select_related("author")
        .prefetch_related("categories", "tags")
    )
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return super().get_permissions()

    def get_serializer_class(self):
        if self.action == "list":
            return BlogPostListSerializer
        return BlogPostDetailSerializer

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

