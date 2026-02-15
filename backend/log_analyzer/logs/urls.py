from django.urls import path
from .views import (
    LogCreateView,
    AverageResponseTimeView,
    TopSlowestRequestsView,
    ErrorCountPerServiceView
)

urlpatterns = [
    path('create/', LogCreateView.as_view()),
    path('average-response/', AverageResponseTimeView.as_view()),
    path('top-slowest/', TopSlowestRequestsView.as_view()),
    path('errors-per-service/', ErrorCountPerServiceView.as_view()),
]