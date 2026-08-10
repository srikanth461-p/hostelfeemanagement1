from .models import SMSLog


def save_sms(student, message):

    SMSLog.objects.create(
        student=student,
        mobile_number=student.phone,
        message=message,
        status="Sent"
    )