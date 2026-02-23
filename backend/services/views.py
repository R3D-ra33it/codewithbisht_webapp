from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.permissions import IsInstructorOrAdmin

from .models import Service, ServiceInquiry
from .serializers import ServiceInquirySerializer, ServiceSerializer


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [IsInstructorOrAdmin()]
        return super().get_permissions()

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class ServiceInquiryViewSet(viewsets.ModelViewSet):
    queryset = ServiceInquiry.objects.all().select_related("service")
    serializer_class = ServiceInquirySerializer
    permission_classes = [permissions.AllowAny]

    @action(detail=True, methods=["post"], permission_classes=[IsInstructorOrAdmin])
    def mark_handled(self, request, pk=None):
        inquiry = self.get_object()
        inquiry.is_handled = True
        inquiry.save()
        return Response(ServiceInquirySerializer(inquiry).data)

