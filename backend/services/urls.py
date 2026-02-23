from rest_framework.routers import DefaultRouter

from .views import ServiceInquiryViewSet, ServiceViewSet

router = DefaultRouter()
router.register("items", ServiceViewSet, basename="service")
router.register("inquiries", ServiceInquiryViewSet, basename="service-inquiry")

urlpatterns = router.urls

