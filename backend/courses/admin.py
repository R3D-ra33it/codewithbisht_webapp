from django.contrib import admin

from .models import (
    Course,
    CourseEnrollment,
    CourseLesson,
    CourseModule,
    LessonProgress,
)


class ModuleInline(admin.TabularInline):
    model = CourseModule
    extra = 1


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "instructor", "is_published", "is_paid", "price")
    list_filter = ("is_published", "is_paid")
    search_fields = ("title", "short_description", "description")
    inlines = [ModuleInline]


@admin.register(CourseModule)
class CourseModuleAdmin(admin.ModelAdmin):
    list_display = ("title", "course", "order")
    list_filter = ("course",)


@admin.register(CourseLesson)
class CourseLessonAdmin(admin.ModelAdmin):
    list_display = ("title", "module", "order", "is_preview")
    list_filter = ("module", "is_preview")


@admin.register(CourseEnrollment)
class CourseEnrollmentAdmin(admin.ModelAdmin):
    list_display = ("student", "course", "progress", "is_active")
    list_filter = ("course", "is_active")


@admin.register(LessonProgress)
class LessonProgressAdmin(admin.ModelAdmin):
    list_display = ("enrollment", "lesson", "is_completed")
    list_filter = ("is_completed",)

