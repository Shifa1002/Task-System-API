// Projects Controller
(function () {
  'use strict';

  angular.module('taskManagerApp.controllers')
    .controller('ProjectsController', ['$scope', 'ApiService', 'NotificationService', function ($scope, ApiService, NotificationService) {
      $scope.projects = [];
      $scope.loading = false;
      $scope.newProject = {};

      // Load all projects
      $scope.loadProjects = function () {
        $scope.loading = true;
        ApiService.projects.getAll($scope.currentUserId)
          .then(function (response) {
            $scope.projects = response.data;
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error loading projects:', error);
            NotificationService.add('Error loading projects', 'error');
            $scope.loading = false;
          });
      };

      // Create new project
      $scope.createProject = function () {
        if (!$scope.newProject.name) {
          NotificationService.add('Project name is required', 'error');
          return;
        }

        $scope.loading = true;
        ApiService.projects.create($scope.newProject)
          .then(function (response) {
            $scope.projects.push(response.data);
            $scope.newProject = {};
            $scope.showCreateForm = false;
            NotificationService.add('Project created successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error creating project:', error);
            NotificationService.add('Error creating project', 'error');
            $scope.loading = false;
          });
      };

      // Update project
      $scope.updateProject = function (project) {
        $scope.loading = true;
        ApiService.projects.update(project.id, project)
          .then(function (response) {
            var index = $scope.projects.findIndex(function (p) {
              return p.id === project.id;
            });
            if (index > -1) {
              $scope.projects[index] = response.data;
            }
            NotificationService.add('Project updated successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error updating project:', error);
            NotificationService.add('Error updating project', 'error');
            $scope.loading = false;
          });
      };

      // Delete project
      $scope.deleteProject = function (project) {
        if (!confirm('Are you sure you want to delete this project?')) {
          return;
        }

        $scope.loading = true;
        ApiService.projects.delete(project.id)
          .then(function () {
            var index = $scope.projects.findIndex(function (p) {
              return p.id === project.id;
            });
            if (index > -1) {
              $scope.projects.splice(index, 1);
            }
            NotificationService.add('Project deleted successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error deleting project:', error);
            NotificationService.add('Error deleting project', 'error');
            $scope.loading = false;
          });
      };

      // Toggle create form
      $scope.toggleCreateForm = function () {
        $scope.showCreateForm = !$scope.showCreateForm;
        $scope.newProject = {};
      };

      // Initialize
      $scope.loadProjects();
    }])

    .controller('ProjectDetailController', ['$scope', '$routeParams', 'ApiService', 'NotificationService', function ($scope, $routeParams, ApiService, NotificationService) {
      $scope.project = {};
      $scope.tasks = [];
      $scope.progress = 0;
      $scope.loading = false;
      $scope.newTask = {};

      var projectId = $routeParams.id;

      // Load project details
      $scope.loadProject = function () {
        $scope.loading = true;
        ApiService.projects.getById(projectId)
          .then(function (response) {
            $scope.project = response.data;
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error loading project:', error);
            NotificationService.add('Error loading project', 'error');
            $scope.loading = false;
          });
      };

      // Load project tasks
      $scope.loadTasks = function () {
        ApiService.tasks.getByProject(projectId)
          .then(function (response) {
            $scope.tasks = response.data;
            $scope.calculateProgress();
          })
          .catch(function (error) {
            console.error('Error loading tasks:', error);
            NotificationService.add('Error loading tasks', 'error');
          });
      };

      // Load project progress
      $scope.loadProgress = function () {
        ApiService.projects.getProgress(projectId)
          .then(function (response) {
            $scope.progress = response.data.progress;
          })
          .catch(function (error) {
            console.error('Error loading progress:', error);
          });
      };

      // Calculate progress locally
      $scope.calculateProgress = function () {
        if ($scope.tasks.length === 0) {
          $scope.progress = 0;
          return;
        }
        var completed = $scope.tasks.filter(function (task) {
          return task.status === 'completed';
        }).length;
        $scope.progress = Math.round((completed / $scope.tasks.length) * 100);
      };

      // Create new task
      $scope.createTask = function () {
        if (!$scope.newTask.title) {
          NotificationService.add('Task title is required', 'error');
          return;
        }

        $scope.newTask.project_id = parseInt(projectId);
        $scope.loading = true;
        ApiService.tasks.create($scope.newTask)
          .then(function (response) {
            $scope.tasks.push(response.data);
            $scope.newTask = {};
            $scope.showCreateForm = false;
            $scope.calculateProgress();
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
            $scope.calculateProgress();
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
            $scope.calculateProgress();
            NotificationService.add('Task deleted successfully', 'success');
            $scope.loading = false;
          })
          .catch(function (error) {
            console.error('Error deleting task:', error);
            NotificationService.add('Error deleting task', 'error');
            $scope.loading = false;
          });
      };

      // Toggle create form
      $scope.toggleCreateForm = function () {
        $scope.showCreateForm = !$scope.showCreateForm;
        $scope.newTask = {};
      };

      // Initialize
      $scope.loadProject();
      $scope.loadTasks();
      $scope.loadProgress();
    }]);
})();
