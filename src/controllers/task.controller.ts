import {repository} from '@loopback/repository';
import {del, get, HttpErrors, param, patch, post, requestBody} from '@loopback/rest';
import {Task} from '../models/task.model';
import {TaskRepository} from '../repositories';

export class TaskController {
  constructor(
    @repository(TaskRepository)
    public taskRepository: TaskRepository,
  ) { }

  // Create a new task
  @post('/tasks')
  async create(
    @requestBody() task: Omit<Task, 'id'>,
  ) {
    // Allow user_id from request body or default to 1 for testing
    const userId = task.user_id || 1;
    return this.taskRepository.create({...task, user_id: userId});
  }

  // Get all tasks for the authenticated user
  @get('/tasks')
  async find(@param.query.number('user_id') userId?: number) {
    // Default to user_id 1 if not provided for testing
    const effectiveUserId = userId || 1;
    return this.taskRepository.find({where: {user_id: effectiveUserId}});
  }

  // Get a single task by id (only if owned by user)
  @get('/tasks/{id}')
  async findById(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const task = await this.taskRepository.findById(id);
    if (task.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    return task;
  }

  // Update a task by id (only if owned by user)
  @patch('/tasks/{id}')
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() task: Partial<Task>,
    @param.query.number('user_id') userId?: number,
  ) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const existingTask = await this.taskRepository.findById(id);
    if (existingTask.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.taskRepository.updateById(id, {...task, updated_at: new Date().toISOString()});
    return this.taskRepository.findById(id);
  }

  // Delete a task by id (only if owned by user)
  @del('/tasks/{id}')
  async deleteById(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const task = await this.taskRepository.findById(id);
    if (task.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.taskRepository.deleteById(id);
    return {message: `Task ${id} deleted successfully`};
  }

  // Get all tasks for a specific project (only if project owned by user)
  @get('/projects/{projectId}/tasks')
  async findByProject(@param.path.number('projectId') projectId: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    return this.taskRepository.find({where: {project_id: projectId, user_id: userId}});
  }
}
