// Dashboard Controller
(function () {
  'use strict';

  angular.module('taskManagerApp.controllers')
    .controller('DashboardController', ['$scope', 'ApiService', 'NotificationService', function ($scope, ApiService, NotificationService) {
      $scope.stats = {
        projects: 0,
        tasks: 0,
        todos: 0,
        completedTasks: 0,
        completedTodos: 0
      };
      $scope.recentProjects = [];
      $scope.recentTasks = [];
      $scope.loading = false;

      // Load dashboard data
      $scope.loadDashboard = function () {
        $scope.loading = true;

        // Load projects
        ApiService.projects.getAll()
          .then(function (response) {
            $scope.stats.projects = response.data.length;
            $scope.recentProjects = response.data.slice(0, 5);
          })
          .catch(function (error) {
            console.error('Error loading projects:', error);
          });

        // Load tasks
        ApiService.tasks.getAll()
          .then(function (response) {
            $scope.stats.tasks = response.data.length;
            $scope.stats.completedTasks = response.data.filter(function (task) {
              return task.status === 'completed';
            }).length;
            $scope.recentTasks = response.data.slice(0, 5);
          })
          .catch(function (error) {
            console.error('Error loading tasks:', error);
          });

        // Load todos
        ApiService.todos.getAll()
          .then(function (response) {
            $scope.stats.todos = response.data.length;
            $scope.stats.completedTodos = response.data.filter(function (todo) {
              return todo.is_completed;
            }).length;
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error loading todos:', error);
            $scope.loading = false;
          });
      };

      // Get task completion percentage
      $scope.getTaskCompletionPercentage = function () {
        if ($scope.stats.tasks === 0) return 0;
        return Math.round(($scope.stats.completedTasks / $scope.stats.tasks) * 100);
      };

      // Get todo completion percentage
      $scope.getTodoCompletionPercentage = function () {
        if ($scope.stats.todos === 0) return 0;
        return Math.round(($scope.stats.completedTodos / $scope.stats.todos) * 100);
      };

      // Get project name by ID
      $scope.getProjectName = function (projectId) {
        var project = $scope.recentProjects.find(function (p) {
          return p.id === projectId;
        });
        return project ? project.name : 'Unknown Project';
      };

      // Get status class
      $scope.getStatusClass = function (status) {
        switch (status) {
          case 'completed':
            return 'status-completed';
          case 'in-progress':
            return 'status-in-progress';
          case 'pending':
          default:
            return 'status-pending';
        }
      };

      // Initialize
      $scope.loadDashboard();
    }]);
})();
