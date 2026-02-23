from django.conf import settings
from django.db import models

from core.models import SluggedModel, TimeStampedModel


class Book(SluggedModel, TimeStampedModel):
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="books",
    )
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(
        upload_to="books/covers/", blank=True, null=True
    )
    is_published = models.BooleanField(default=False)
    is_paid = models.BooleanField(default=False)
    price = models.DecimalField(
        max_digits=8, decimal_places=2, default=0
    )

    class Meta:
        ordering = ["title"]

    def __str__(self) -> str:
        return self.title


class Chapter(TimeStampedModel):
    book = models.ForeignKey(
        Book, on_delete=models.CASCADE, related_name="chapters"
    )
    title = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["order"]

    def __str__(self) -> str:
        return f"{self.book.title} - {self.title}"


class Lesson(TimeStampedModel):
    chapter = models.ForeignKey(
        Chapter, on_delete=models.CASCADE, related_name="lessons"
    )
    title = models.CharField(max_length=255)
    content_markdown = models.TextField()
    order = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["order"]

    def __str__(self) -> str:
        return f"{self.chapter.title} - {self.title}"

