from calendar import monthrange
from decimal import Decimal
from datetime import date

from students.models import Student
from .models import Payment
from notifications.sms import send_pending_sms


def calculate_first_month_fee(joining_date, monthly_fee):
    """
    Calculate prorated fee for the first month.
    """

    total_days = monthrange(
        joining_date.year,
        joining_date.month
    )[1]

    remaining_days = total_days - joining_date.day + 1

    daily_fee = Decimal(monthly_fee) / Decimal(total_days)

    amount = daily_fee * Decimal(remaining_days)

    return round(amount, 2)


def generate_monthly_payments():
    """
    Generate monthly payment records for all active students.
    """

    today = date.today()

    students = Student.objects.filter(status="Active")

    for student in students:

        payment_exists = Payment.objects.filter(
            student=student,
            month=today.month,
            year=today.year
        ).exists()

        if not payment_exists:

            payment = Payment.objects.create(
                student=student,
                month=today.month,
                year=today.year,
                amount=student.monthly_fee,
                due_date=date(today.year, today.month, 10),
                payment_status="Pending"
            )

            send_pending_sms(student, payment.amount)