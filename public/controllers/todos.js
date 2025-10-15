// Todos Controller
(function () {
  'use strict';

  angular.module('taskManagerApp.controllers')
    .controller('TodosController', ['$scope', 'ApiService', 'NotificationService', function ($scope, ApiService, NotificationService) {
      $scope.todos = [];
      $scope.loading = false;
      $scope.newTodo = {};

      // Load all todos
      $scope.loadTodos = function () {
        $scope.loading = true;
        ApiService.todos.getAll($scope.currentUserId)
          .then(function (response) {
            $scope.todos = response.data;
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error loading todos:', error);
            NotificationService.add('Error loading todos', 'error');
            $scope.loading = false;
          });
      };

      // Create new todo
      $scope.createTodo = function () {
        if (!$scope.newTodo.title) {
          NotificationService.add('Todo title is required', 'error');
          return;
        }

        $scope.loading = true;
        ApiService.todos.create($scope.newTodo)
          .then(function (response) {
            $scope.todos.push(response.data);
            $scope.newTodo = {};
            $scope.showCreateForm = false;
            NotificationService.add('Todo created successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error creating todo:', error);
            NotificationService.add('Error creating todo', 'error');
            $scope.loading = false;
          });
      };

      // Update todo
      $scope.updateTodo = function (todo) {
        $scope.loading = true;
        ApiService.todos.update(todo.id, todo)
          .then(function (response) {
            var index = $scope.todos.findIndex(function (t) {
              return t.id === todo.id;
            });
            if (index > -1) {
              $scope.todos[index] = response.data;
            }
            NotificationService.add('Todo updated successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error updating todo:', error);
            NotificationService.add('Error updating todo', 'error');
            $scope.loading = false;
          });
      };

      // Delete todo
      $scope.deleteTodo = function (todo) {
        if (!confirm('Are you sure you want to delete this todo?')) {
          return;
        }

        $scope.loading = true;
        ApiService.todos.delete(todo.id)
          .then(function () {
            var index = $scope.todos.findIndex(function (t) {
              return t.id === todo.id;
            });
            if (index > -1) {
              $scope.todos.splice(index, 1);
            }
            NotificationService.add('Todo deleted successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error deleting todo:', error);
            NotificationService.add('Error deleting todo', 'error');
            $scope.loading = false;
          });
      };

      // Toggle todo completion
      $scope.toggleTodo = function (todo) {
        todo.is_completed = !todo.is_completed;
        $scope.updateTodo(todo);
      };

      // Get completed todos count
      $scope.getCompletedCount = function () {
        return $scope.todos.filter(function (todo) {
          return todo.is_completed;
        }).length;
      };

      // Get pending todos count
      $scope.getPendingCount = function () {
        return $scope.todos.filter(function (todo) {
          return !todo.is_completed;
        }).length;
      };

      // Get completion percentage
      $scope.getCompletionPercentage = function () {
        if ($scope.todos.length === 0) return 0;
        return Math.round(($scope.getCompletedCount() / $scope.todos.length) * 100);
      };

      // Filter todos
      $scope.filter = {
        show: 'all' // all, completed, pending
      };

      $scope.getFilteredTodos = function () {
        switch ($scope.filter.show) {
          case 'completed':
            return $scope.todos.filter(function (todo) {
              return todo.is_completed;
            });
          case 'pending':
            return $scope.todos.filter(function (todo) {
              return !todo.is_completed;
            });
          default:
            return $scope.todos;
        }
      };

      // Toggle create form
      $scope.toggleCreateForm = function () {
        $scope.showCreateForm = !$scope.showCreateForm;
        $scope.newTodo = {};
      };

      // Initialize
      $scope.loadTodos();
    }]);
})();
