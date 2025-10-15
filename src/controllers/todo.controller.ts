import {repository} from '@loopback/repository';
import {del, get, HttpErrors, param, patch, post, requestBody} from '@loopback/rest';
import {Todo} from '../models/todo.model';
import {TodoRepository} from '../repositories';

export class TodoController {
  constructor(
    @repository(TodoRepository)
    public todoRepository: TodoRepository,
  ) { }

  @post('/todos')
  async create(
    @requestBody() todo: Omit<Todo, 'id'>,
  ): Promise<Todo> {
    // Allow user_id from request body or default to 1 for testing
    const userId = todo.user_id || 1;
    return this.todoRepository.create({...todo, user_id: userId});
  }

  @get('/todos')
  async find(@param.query.number('user_id') userId?: number) {
    // Default to user_id 1 if not provided for testing
    const effectiveUserId = userId || 1;
    return this.todoRepository.find({where: {user_id: effectiveUserId}});
  }

  @patch('/todos/{id}')
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() todo: Partial<Todo>,
    @param.query.number('user_id') userId?: number,
  ) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const existingTodo = await this.todoRepository.findById(id);
    if (existingTodo.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.todoRepository.updateById(id, {...todo, updated_at: new Date().toISOString()});
    return this.todoRepository.findById(id);
  }

  @del('/todos/{id}')
  async deleteById(@param.path.number('id') id: number, @param.query.number('user_id') userId?: number) {
    if (!userId) {
      throw new HttpErrors.BadRequest('user_id query parameter is required');
    }
    const todo = await this.todoRepository.findById(id);
    if (todo.user_id !== userId) {
      throw new HttpErrors.Forbidden('Access denied');
    }
    await this.todoRepository.deleteById(id);
    return {message: `Todo ${id} deleted successfully`};
  }
}
