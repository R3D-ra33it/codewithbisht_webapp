from rest_framework import serializers

from .models import TutoringBooking, TutoringSlot


class TutoringSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = TutoringSlot
        fields = ["id", "tutor", "start_time", "end_time", "is_booked"]
        read_only_fields = ["id", "is_booked"]


class TutoringBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = TutoringBooking
        fields = ["id", "slot", "student", "notes", "status"]
        read_only_fields = ["id", "student", "status"]

