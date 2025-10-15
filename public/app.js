// Main AngularJS Application
(function () {
  'use strict';

  // Create the main module
  angular.module('taskManagerApp', [
    'ngRoute',
    'ngResource',
    'taskManagerApp.controllers',
    'taskManagerApp.services',
    'taskManagerApp.directives'
  ])

    // Configure routing
    .config(['$routeProvider', '$locationProvider', function ($routeProvider, $locationProvider) {
      $routeProvider
        .when('/', {
          templateUrl: 'views/dashboard.html',
          controller: 'DashboardController'
        })
        .when('/projects', {
          templateUrl: 'views/projects.html',
          controller: 'ProjectsController'
        })
        .when('/projects/:id', {
          templateUrl: 'views/project-detail.html',
          controller: 'ProjectDetailController'
        })
        .when('/tasks', {
          templateUrl: 'views/tasks.html',
          controller: 'TasksController'
        })
        .when('/todos', {
          templateUrl: 'views/todos.html',
          controller: 'TodosController'
        })
        .otherwise({
          redirectTo: '/'
        });

      $locationProvider.html5Mode(false);
    }])

    // Main app controller
    .controller('AppController', ['$scope', function ($scope) {
      $scope.currentYear = new Date().getFullYear();
      $scope.currentUserId = 1; // Default user ID for testing
    }]);

  // Create sub-modules
  angular.module('taskManagerApp.controllers', []);
  angular.module('taskManagerApp.services', []);
  angular.module('taskManagerApp.directives', []);

})();
