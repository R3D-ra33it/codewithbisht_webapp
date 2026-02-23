from django.conf import settings
from django.db import models

from core.models import SluggedModel, TimeStampedModel


class Service(SluggedModel, TimeStampedModel):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="services",
    )
    title = models.CharField(max_length=255)
    short_description = models.CharField(max_length=300, blank=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    price_from = models.DecimalField(
        max_digits=8, decimal_places=2, default=0
    )

    class Meta:
        ordering = ["title"]

    def __str__(self) -> str:
        return self.title


class ServiceInquiry(TimeStampedModel):
    service = models.ForeignKey(
        Service, on_delete=models.CASCADE, related_name="inquiries"
    )
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    is_handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Inquiry for {self.service.title} from {self.name}"

