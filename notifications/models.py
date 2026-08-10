from django.db import models
from students.models import Student


class SMSLog(models.Model):

    STATUS_CHOICES = (
        ("Pending", "Pending"),
        ("Sent", "Sent"),
        ("Failed", "Failed"),
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE
    )

    mobile_number = models.CharField(
        max_length=15
    )

    message = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    sent_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.student.full_name