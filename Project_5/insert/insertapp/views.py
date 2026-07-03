from django.shortcuts import render

# Create your views here.
def home(request):
   from django.shortcuts import render
from .models import Student

def student_form(request):

    if request.method == "POST":
        name = request.POST.get('name')
        email = request.POST.get('email')
        mobile = request.POST.get('mobile')

        Student.objects.create(
            name=name,
            email=email,
            mobile=mobile
        )

        return render(request, 'home.html', {
            'msg': 'Data Inserted Successfully'
        })

    return render(request, 'home.html')