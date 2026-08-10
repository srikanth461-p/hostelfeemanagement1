from django.db import models


class Hostel(models.Model):
    hostel_name = models.CharField(max_length=100)
    address = models.TextField()
    warden_name = models.CharField(max_length=100)
    contact_number = models.CharField(max_length=15)

    def __str__(self):
        return self.hostel_name


class Room(models.Model):
    hostel = models.ForeignKey(
        Hostel,
        on_delete=models.CASCADE
    )

    room_number = models.CharField(max_length=10)

    capacity = models.PositiveIntegerField(default=4)

    monthly_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    occupied = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.room_number