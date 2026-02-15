from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Avg, Count
from .models import Log
from .serializers import LogSerializer

#Log Entry
class LogCreateView(APIView):
    def post(self, request):
        serializer = LogSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


#Average Response Time
class AverageResponseTimeView(APIView):
    def get(self, request):
        avg_time = Log.objects.aggregate(
            average_response_time=Avg('response_time')
        )

        return Response(avg_time)



#Top 5 Slowest Requests
class TopSlowestRequestsView(APIView):
    def get(self, request):
        slow_logs = Log.objects.order_by('-response_time')[:5]
        serializer = LogSerializer(slow_logs, many=True)
        return Response(serializer.data)


#Error Count Per Service
class ErrorCountPerServiceView(APIView):
    def get(self, request):
        error = (
            Log.objects
            .filter(log_level='ERROR')
            .values('service_name')
            .annotate(error_count=Count('id'))
        )
        return Response(error)