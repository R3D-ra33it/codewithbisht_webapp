from django.contrib import admin

from .models import Service, ServiceInquiry


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "price_from")
    list_filter = ("is_active",)
    search_fields = ("title", "short_description", "description")


@admin.register(ServiceInquiry)
class ServiceInquiryAdmin(admin.ModelAdmin):
    list_display = ("service", "name", "email", "is_handled", "created_at")
    list_filter = ("is_handled", "service")

