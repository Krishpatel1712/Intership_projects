from django.urls import path
from . import views

urlpattern = [
    path('/',views.product,name='product')
]