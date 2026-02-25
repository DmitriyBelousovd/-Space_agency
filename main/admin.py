from django.contrib import admin
from adminsortable2.admin import SortableAdminMixin
from django.utils.html import format_html
from .models import SliderImage


@admin.register(SliderImage)
class SliderImageAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ['order', 'image_preview', 'title', 'is_active', 'created_at']
    list_display_links = ['title']
    list_editable = ['is_active']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title']

    fieldsets = (
        ('Информация', {
            'fields': ('title', 'image', 'is_active')
        }),
    )

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="max-height: 50px; max-width: 50px;" />',
                               obj.image.url)
        return 'Нет изображения'

    image_preview.short_description = 'Превью'

    class Media:
        css = {
            'all': ('css/admin.css',)
        }
# Register your models here.
