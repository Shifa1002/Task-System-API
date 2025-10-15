import {repository} from '@loopback/repository';
import {del, get, HttpErrors, param, patch, post, requestBody} from '@loopback/rest';
import {Project} from '../models/project.model';
import {ProjectRepository, TaskRepository} from '../repositories';

export class ProjectController {
  constructor(
    @repository(ProjectRepository)
    public projectRepository: ProjectRepository,
    @repository(TaskRepository)
    public taskRepository: TaskRepository, // to calculate progress
  ) { }

  // Create a new project
  @post('/projects')
  async create(
    @requestBody() project: Omit<Project, 'id'>,
  ) {
    // Allow user_id from request body or default to 1 for testing
    const userId = project.user_id || 1;
    return this.projectRepository.create({...project, user_id: userId});
  }

  // Get all projects for the authenticated user
  @get('/projects')
  async find(@param.query.number('user_id') userId?: number) {
    // Default to user_id 1 if not provided for testing
    const effectiveUserId = userId || 1;
    return this.projectRepository.find({where: {user_id: effectiveUserId}});
  }

  // Get a single project by id (only if owned by user)
  @get('/projects/{id}')
  async findById(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const project = await this.projectRepository.findById(id);
    if (project.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    return project;
  }

  // Update a project by id (only if owned by user)
  @patch('/projects/{id}')
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() project: Partial<Project>,
    @param.query.number('user_id') userId?: number,
  ) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const existingProject = await this.projectRepository.findById(id);
    if (existingProject.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.projectRepository.updateById(id, {...project, updated_at: new Date().toISOString()});
    return this.projectRepository.findById(id);
  }

  // Delete a project by id (only if owned by user)
  @del('/projects/{id}')
  async deleteById(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const project = await this.projectRepository.findById(id);
    if (project.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.projectRepository.deleteById(id);
    return {message: `Project ${id} deleted successfully`};
  }

  // Get project progress (% of tasks completed)
  @get('/projects/{id}/progress')
  async getProgress(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const project = await this.projectRepository.findById(id);
    if (project.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    const tasks = await this.taskRepository.find({where: {project_id: id, user_id: userId}});
    if (tasks.length === 0) return {progress: 0};
    const completed = tasks.filter(t => t.status === 'completed').length;
    return {progress: Math.round((completed / tasks.length) * 100)};
  }

}
