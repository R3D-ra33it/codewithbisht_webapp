from rest_framework import permissions, viewsets

from accounts.permissions import IsInstructorOrAdmin

from .models import Video, VideoCategory, VideoPlaylist
from .serializers import (
    VideoCategorySerializer,
    VideoPlaylistSerializer,
    VideoSerializer,
)


class VideoCategoryViewSet(viewsets.ModelViewSet):
    queryset = VideoCategory.objects.all()
    serializer_class = VideoCategorySerializer
    permission_classes = [IsInstructorOrAdmin]


class VideoPlaylistViewSet(viewsets.ModelViewSet):
    queryset = VideoPlaylist.objects.all()
    serializer_class = VideoPlaylistSerializer
    permission_classes = [IsInstructorOrAdmin]


class VideoViewSet(viewsets.ModelViewSet):
    queryset = Video.objects.filter(is_public=True).select_related(
        "category", "playlist", "owner"
    )
    serializer_class = VideoSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return super().get_permissions()

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

