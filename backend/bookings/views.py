from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsInstructorOrAdmin

from .models import TutoringBooking, TutoringSlot
from .serializers import TutoringBookingSerializer, TutoringSlotSerializer


class TutoringSlotViewSet(viewsets.ModelViewSet):
    queryset = TutoringSlot.objects.all().select_related("tutor")
    serializer_class = TutoringSlotSerializer
    permission_classes = [IsInstructorOrAdmin]


class TutoringBookingViewSet(viewsets.ModelViewSet):
    serializer_class = TutoringBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return TutoringBooking.objects.filter(student=self.request.user).select_related(
            "slot", "slot__tutor"
        )

    def perform_create(self, serializer):
        slot = serializer.validated_data["slot"]
        if slot.is_booked:
            raise ValueError("Slot already booked.")
        slot.is_booked = True
        slot.save()
        serializer.save(student=self.request.user)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        booking = self.get_object()
        booking.status = "cancelled"
        booking.slot.is_booked = False
        booking.slot.save()
        booking.save()
        return Response(TutoringBookingSerializer(booking).data)

