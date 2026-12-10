from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, OTPVerification
@admin.register(User)
class HomiQUserAdmin(UserAdmin):
    ordering=('email',); list_display=('email','phone','role','is_active','email_verified','phone_verified')
    fieldsets=((None,{'fields':('email','password')}),('Personal info',{'fields':('first_name','last_name','phone','role','email_verified','phone_verified')}),('Permissions',{'fields':('is_active','is_staff','is_superuser','groups','user_permissions')}))
    add_fieldsets=((None,{'classes':('wide',),'fields':('email','phone','role','password1','password2')}),)
    search_fields=('email','phone')
admin.site.register(OTPVerification)
