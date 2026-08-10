import random
import string


def generate_receipt_number():
    """
    Generate a unique receipt number.
    Example:
    REC-8F4A2D91
    """
    random_string = ''.join(
        random.choices(
            string.ascii_uppercase + string.digits,
            k=8
        )
    )

    return f"REC-{random_string}"


def generate_transaction_id():
    """
    Generate a unique transaction ID.
    Example:
    TXN-A82K91LM
    """
    random_string = ''.join(
        random.choices(
            string.ascii_uppercase + string.digits,
            k=8
        )
    )

    return f"TXN-{random_string}"