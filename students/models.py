from django.db import models


class Student(models.Model):

    GENDER = (
        ("Male", "Male"),
        ("Female", "Female"),
    )

    PAYMENT_STATUS = (
        ("Paid", "Paid"),
        ("Pending", "Pending"),
    )

    full_name = models.CharField(max_length=19)
    father_name = models.CharField(max_length=19)

    phone = models.CharField(max_length=15)
    email = models.EmailField(unique=True)

    gender = models.CharField(max_length=10, choices=GENDER)

    address = models.TextField()

    room_number = models.CharField(max_length=20)

    joining_date = models.DateField()

    monthly_fee = models.DecimalField(max_digits=10, decimal_places=2)

    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default="Pending"
    )

    def __str__(self):
        return self.full_name