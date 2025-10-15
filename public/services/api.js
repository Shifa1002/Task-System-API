// API Services
(function () {
  'use strict';

  angular.module('taskManagerApp.services')
    .factory('ApiService', ['$http', '$q', function ($http, $q) {
      var baseUrl = ''; // API

      return {
        // Projects API
        projects: {
          getAll: function (userId) {
            return $http.get(baseUrl + '/projects', { params: { user_id: userId || 1 } });
          },
          getById: function (id, userId) {
            return $http.get(baseUrl + '/projects/' + id, { params: { user_id: userId || 1 } });
          },
          create: function (project, userId) {
            return $http.post(baseUrl + '/projects', Object.assign({}, project, { user_id: userId || 1 }));
          },
          update: function (id, project, userId) {
            return $http.patch(baseUrl + '/projects/' + id, project, { params: { user_id: userId || 1 } });
          },
          delete: function (id, userId) {
            return $http.delete(baseUrl + '/projects/' + id, { params: { user_id: userId || 1 } });
          },
          getProgress: function (id, userId) {
            return $http.get(baseUrl + '/projects/' + id + '/progress', { params: { user_id: userId || 1 } });
          }
        },

        // Tasks API
        tasks: {
          getAll: function (userId) {
            return $http.get(baseUrl + '/tasks', { params: { user_id: userId || 1 } });
          },
          getById: function (id, userId) {
            return $http.get(baseUrl + '/tasks/' + id, { params: { user_id: userId || 1 } });
          },
          create: function (task, userId) {
            return $http.post(baseUrl + '/tasks', Object.assign({}, task, { user_id: userId || 1 }));
          },
          update: function (id, task, userId) {
            return $http.patch(baseUrl + '/tasks/' + id, task, { params: { user_id: userId || 1 } });
          },
          delete: function (id, userId) {
            return $http.delete(baseUrl + '/tasks/' + id, { params: { user_id: userId || 1 } });
          },
          getByProject: function (projectId, userId) {
            return $http.get(baseUrl + '/projects/' + projectId + '/tasks', { params: { user_id: userId || 1 } });
          }
        },

        // Todos API
        todos: {
          getAll: function (userId) {
            return $http.get(baseUrl + '/todos', { params: { user_id: userId || 1 } });
          },
          create: function (todo, userId) {
            return $http.post(baseUrl + '/todos', Object.assign({}, todo, { user_id: userId || 1 }));
          },
          update: function (id, todo, userId) {
            return $http.patch(baseUrl + '/todos/' + id, todo, { params: { user_id: userId || 1 } });
          },
          delete: function (id, userId) {
            return $http.delete(baseUrl + '/todos/' + id, { params: { user_id: userId || 1 } });
          }
        }
      };
    }])

    // Notification service
    .factory('NotificationService', ['$timeout', function ($timeout) {
      var notifications = [];

      return {
        add: function (message, type) {
          type = type || 'info';
          var notification = {
            id: Date.now(),
            message: message,
            type: type,
            timestamp: new Date()
          };
          notifications.push(notification);

          // Auto remove after 5 seconds
          $timeout(function () {
            this.remove(notification.id);
          }.bind(this), 5000);

          return notification;
        },
        remove: function (id) {
          var index = notifications.findIndex(function (n) {
            return n.id === id;
          });
          if (index > -1) {
            notifications.splice(index, 1);
          }
        },
        getAll: function () {
          return notifications;
        },
        clear: function () {
          notifications.length = 0;
        }
      };
    }]);
})();
