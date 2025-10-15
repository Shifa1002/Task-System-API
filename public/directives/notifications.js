// Notification Directive
(function () {
  'use strict';

  angular.module('taskManagerApp.directives')
    .directive('notificationContainer', function () {
      return {
        restrict: 'E',
        templateUrl: 'directives/notification-container.html',
        controller: 'NotificationController'
      };
    })
    .controller('NotificationController', ['$scope', 'NotificationService', function ($scope, NotificationService) {
      $scope.notifications = [];

      // Watch for new notifications
      $scope.$watch(function () {
        return NotificationService.getAll();
      }, function (newNotifications) {
        $scope.notifications = newNotifications;
      }, true);

      // Remove notification
      $scope.removeNotification = function (id) {
        NotificationService.remove(id);
      };
    }]);
})();
