// Tasks Controller
(function () {
  'use strict';

  angular.module('taskManagerApp.controllers')
    .controller('TasksController', ['$scope', 'ApiService', 'NotificationService', function ($scope, ApiService, NotificationService) {
      $scope.tasks = [];
      $scope.projects = [];
      $scope.loading = false;
      $scope.newTask = {};
      $scope.filter = {
        status: '',
        project: ''
      };

      // Load all tasks
      $scope.loadTasks = function () {
        $scope.loading = true;
        ApiService.tasks.getAll($scope.currentUserId)
          .then(function (response) {
            $scope.tasks = response.data;
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error loading tasks:', error);
            NotificationService.add('Error loading tasks', 'error');
            $scope.loading = false;
          });
      };

      // Load all projects for dropdown
      $scope.loadProjects = function () {
        ApiService.projects.getAll($scope.currentUserId)
          .then(function (response) {
            $scope.projects = response.data;
          })
          .catch(function (error) {
            console.error('Error loading projects:', error);
          });
      };

      // Create new task
      $scope.createTask = function () {
        if (!$scope.newTask.title) {
          NotificationService.add('Task title is required', 'error');
          return;
        }

        $scope.loading = true;
        ApiService.tasks.create($scope.newTask)
          .then(function (response) {
            $scope.tasks.push(response.data);
            $scope.newTask = {};
            $scope.showCreateForm = false;
            NotificationService.add('Task created successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error creating task:', error);
            NotificationService.add('Error creating task', 'error');
            $scope.loading = false;
          });
      };

      // Update task
      $scope.updateTask = function (task) {
        $scope.loading = true;
        ApiService.tasks.update(task.id, task)
          .then(function (response) {
            var index = $scope.tasks.findIndex(function (t) {
              return t.id === task.id;
            });
            if (index > -1) {
              $scope.tasks[index] = response.data;
            }
            NotificationService.add('Task updated successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error updating task:', error);
            NotificationService.add('Error updating task', 'error');
            $scope.loading = false;
          });
      };

      // Delete task
      $scope.deleteTask = function (task) {
        if (!confirm('Are you sure you want to delete this task?')) {
          return;
        }

        $scope.loading = true;
        ApiService.tasks.delete(task.id)
          .then(function () {
            var index = $scope.tasks.findIndex(function (t) {
              return t.id === task.id;
            });
            if (index > -1) {
              $scope.tasks.splice(index, 1);
            }
            NotificationService.add('Task deleted successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error deleting task:', error);
            NotificationService.add('Error deleting task', 'error');
            $scope.loading = false;
          });
      };

      // Toggle task status
      $scope.toggleTaskStatus = function (task) {
        var newStatus = task.status === 'completed' ? 'pending' : 'completed';
        task.status = newStatus;
        $scope.updateTask(task);
      };

      // Get filtered tasks
      $scope.getFilteredTasks = function () {
        var filtered = $scope.tasks;

        if ($scope.filter.status) {
          filtered = filtered.filter(function (task) {
            return task.status === $scope.filter.status;
          });
        }

        if ($scope.filter.project) {
          filtered = filtered.filter(function (task) {
            return task.project_id == $scope.filter.project;
          });
        }

        return filtered;
      };

      // Clear filters
      $scope.clearFilters = function () {
        $scope.filter = {
          status: '',
          project: ''
        };
      };

      // Get project name by ID
      $scope.getProjectName = function (projectId) {
        var project = $scope.projects.find(function (p) {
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

      // Toggle create form
      $scope.toggleCreateForm = function () {
        $scope.showCreateForm = !$scope.showCreateForm;
        $scope.newTask = {};
      };

      // Initialize
      $scope.loadTasks();
      $scope.loadProjects();
    }]);
})();
