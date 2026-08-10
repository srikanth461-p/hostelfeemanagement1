from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action

from .models import Payment
from .serializers import PaymentSerializer

from notifications.sms import send_success_sms


class PaymentViewSet(viewsets.ModelViewSet):

    queryset = Payment.objects.all()

    serializer_class = PaymentSerializer


    @action(detail=True, methods=["post"])
    def pay(self, request, pk=None):

        payment = self.get_object()

        payment.payment_status = "Paid"

        payment.save()

        send_success_sms(
            payment.student,
            payment.amount
        )

        return Response(
            {
                "message": "Payment Successful"
            }
        )