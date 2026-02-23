from django.contrib import admin

from .models import TutoringBooking, TutoringSlot


@admin.register(TutoringSlot)
class TutoringSlotAdmin(admin.ModelAdmin):
    list_display = ("tutor", "start_time", "end_time", "is_booked")
    list_filter = ("tutor", "is_booked")


@admin.register(TutoringBooking)
class TutoringBookingAdmin(admin.ModelAdmin):
    list_display = ("student", "slot", "status", "created_at")
    list_filter = ("status",)

