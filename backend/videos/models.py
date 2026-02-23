from django.conf import settings
from django.db import models

from core.models import SluggedModel, TimeStampedModel


class VideoCategory(SluggedModel, TimeStampedModel):
    name = models.CharField(max_length=120, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class VideoPlaylist(SluggedModel, TimeStampedModel):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    class Meta:
        ordering = ["title"]

    def __str__(self) -> str:
        return self.title


class Video(SluggedModel, TimeStampedModel):
    class SourceType(models.TextChoices):
        UPLOAD = "upload", "Upload"
        YOUTUBE = "youtube", "YouTube"

    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    source_type = models.CharField(
        max_length=20, choices=SourceType.choices, default=SourceType.YOUTUBE
    )
    video_file = models.FileField(
        upload_to="videos/", blank=True, null=True
    )
    youtube_url = models.URLField(blank=True)
    thumbnail = models.ImageField(
        upload_to="videos/thumbnails/", blank=True, null=True
    )
    category = models.ForeignKey(
        VideoCategory,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="videos",
    )
    playlist = models.ForeignKey(
        VideoPlaylist,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="videos",
    )
    is_public = models.BooleanField(default=True)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="videos",
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title

