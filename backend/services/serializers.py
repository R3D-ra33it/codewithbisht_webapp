from rest_framework import serializers

from .models import Service, ServiceInquiry


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "title",
            "short_description",
            "description",
            "slug",
            "is_active",
            "price_from",
        ]
        read_only_fields = ["id", "slug"]


class ServiceInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceInquiry
        fields = ["id", "service", "name", "email", "message", "is_handled"]
        read_only_fields = ["id", "is_handled"]

