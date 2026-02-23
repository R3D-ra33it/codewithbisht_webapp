from django.conf import settings
from django.db import models

from core.models import TimeStampedModel


class TutoringSlot(TimeStampedModel):
    tutor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tutoring_slots",
    )
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    is_booked = models.BooleanField(default=False)

    class Meta:
        ordering = ["start_time"]

    def __str__(self) -> str:
        return f"{self.tutor} - {self.start_time} to {self.end_time}"


class TutoringBooking(TimeStampedModel):
    slot = models.OneToOneField(
        TutoringSlot,
        on_delete=models.CASCADE,
        related_name="booking",
    )
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tutoring_bookings",
    )
    notes = models.TextField(blank=True)
    status = models.CharField(
        max_length=20,
        choices=(
            ("pending", "Pending"),
            ("confirmed", "Confirmed"),
            ("cancelled", "Cancelled"),
        ),
        default="pending",
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.student} -> {self.slot}"

