from rest_framework import serializers

from .models import Video, VideoCategory, VideoPlaylist


class VideoCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = VideoCategory
        fields = ["id", "name", "slug"]


class VideoPlaylistSerializer(serializers.ModelSerializer):
    class Meta:
        model = VideoPlaylist
        fields = ["id", "title", "slug", "description"]


class VideoSerializer(serializers.ModelSerializer):
    category = VideoCategorySerializer(read_only=True)
    playlist = VideoPlaylistSerializer(read_only=True)

    class Meta:
        model = Video
        fields = "__all__"
        read_only_fields = ["id", "owner", "created_at", "updated_at"]

