from django.contrib import admin

from .models import Video, VideoCategory, VideoPlaylist


@admin.register(VideoCategory)
class VideoCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "created_at")
    search_fields = ("name",)


@admin.register(VideoPlaylist)
class VideoPlaylistAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "created_at")
    search_fields = ("title",)


@admin.register(Video)
class VideoAdmin(admin.ModelAdmin):
    list_display = ("title", "source_type", "is_public", "owner", "created_at")
    list_filter = ("source_type", "is_public", "category", "playlist")
    search_fields = ("title", "description")

