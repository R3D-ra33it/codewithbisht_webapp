from rest_framework.routers import DefaultRouter

from .views import TutoringBookingViewSet, TutoringSlotViewSet

router = DefaultRouter()
router.register("slots", TutoringSlotViewSet, basename="tutoring-slot")
router.register("items", TutoringBookingViewSet, basename="tutoring-booking")

urlpatterns = router.urls

