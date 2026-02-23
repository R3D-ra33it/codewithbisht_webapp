from rest_framework.routers import DefaultRouter

from .views import VideoCategoryViewSet, VideoPlaylistViewSet, VideoViewSet

router = DefaultRouter()
router.register("categories", VideoCategoryViewSet, basename="video-category")
router.register("playlists", VideoPlaylistViewSet, basename="video-playlist")
router.register("items", VideoViewSet, basename="video")

urlpatterns = router.urls

