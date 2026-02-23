from django.contrib import admin

from .models import Book, Chapter, Lesson


class ChapterInline(admin.TabularInline):
    model = Chapter
    extra = 1


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "is_published", "is_paid", "price")
    list_filter = ("is_published", "is_paid")
    search_fields = ("title", "subtitle", "description")
    inlines = [ChapterInline]


@admin.register(Chapter)
class ChapterAdmin(admin.ModelAdmin):
    list_display = ("title", "book", "order")
    list_filter = ("book",)


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ("title", "chapter", "order")
    list_filter = ("chapter",)

