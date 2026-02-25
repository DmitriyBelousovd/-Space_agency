from django.shortcuts import render
from .models import SliderImage

def index(request):
    slider_images = SliderImage.objects.filter(is_active=True).order_by('order')
    return render(request, 'main/index.html', {
        'slider_images': slider_images
    })

# Create your views here.
