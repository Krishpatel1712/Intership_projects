from django.urls import path
from . import views

urlpatterns=[
    path('',views.home,name='home'),
    path('about/', views.about,name='about'),
    path('services/', views.services,name='services'),
    path('contact/', views.contact,name='contact'),
    path('portfolio/', views.portfolio,name='portfolio'),
    path('about_team/', views.about_team, name='about_team'),
    path('portfolio/portfolio_click/', views.portfolio_click, name='portfolio_click'),
    path('service_click', views.service_click, name='service_click'),
  

]