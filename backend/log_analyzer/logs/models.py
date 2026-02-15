from django.db import models



class Log(models.Model):
    SERVICE_CHOICES = [
        ('auth', 'Auth Service'),
        ('payment', 'Payment Service'),
        ('orders', 'Order Service'),
    ]

    LOG_LEVELS = [
        ('INFO', 'Info'),
        ('ERROR', 'Error'),
        ('WARNING', 'Warning'),
    ]

    service_name = models.CharField(max_length=50)
    log_level = models.CharField(max_length=10, choices=LOG_LEVELS)
    response_time = models.FloatField() 
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.service_name} - {self.log_level}"

