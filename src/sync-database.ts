import {PostgresDataSource} from './datasources/postgres.datasource';
import {TodoRepository, TaskRepository, ProjectRepository} from './repositories';

async function syncDatabase() {
  const dataSource = new PostgresDataSource();

  const todoRepo = new TodoRepository(dataSource);
  const taskRepo = new TaskRepository(dataSource);
  const projectRepo = new ProjectRepository(dataSource);

  try {
   dataSource.automigrate(['Project', 'Task', 'Todo']);

    console.log('✅ Database synced successfully: Todo, Task, Project');
  } catch (err) {
    console.error('❌ Error syncing database', err);
  } finally {
    await dataSource.disconnect();
  }
}

syncDatabase();
