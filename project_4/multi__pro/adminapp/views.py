from django.shortcuts import render

# Create your views here.

def home(request):
    return render(request, 'home.html')

def about(request):
    return render(request, 'about.html')

def services(request):
    return render(request, 'services.html')

def contact(request):
    return render(request, 'contact.html')

def portfolio(request):
    return render(request, 'portfolio.html')

def about_team(request):
    return render(request, 'about_team.html')

def portfolio_click(request):
    return render(request, 'portfolio_click.html')

def service_click(request):
    return render(request, 'service_click.html')







    