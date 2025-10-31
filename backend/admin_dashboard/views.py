from django.contrib.auth.decorators import user_passes_test

def superadmin_required(view_func):
    return user_passes_test(lambda u: u.is_authenticated and u.is_superadmin())(view_func)
