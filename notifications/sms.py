from .services import save_sms


def send_pending_sms(student, amount):

    message = f"""
Dear {student.name},

Your hostel fee is pending.

Amount : ₹{amount}

Please pay your fee.

Thank You.
"""

    save_sms(student, message)


def send_success_sms(student, amount):

    message = f"""
Dear {student.name},

Your payment of ₹{amount} has been received successfully.

Thank you.

Have a Nice Day.
"""

    save_sms(student, message)