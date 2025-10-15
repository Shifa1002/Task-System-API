import {Entity, model, property} from '@loopback/repository';

@model()
export class Task extends Entity {
  @property({id: true, generated: true})
  id?: number;

  @property({required: true})
  user_id: number;

  @property()
  project_id: number;

  @property({required: true})
  title: string;

  @property()
  description?: string;

  @property({default: 'pending'})
  status?: string;

  @property({default: 'medium'})
  priority?: string;

  @property({type: 'date'})
  due_date?: string;

  @property({type: 'date', defaultFn: 'now'})
  created_at?: string;

  @property({type: 'date', defaultFn: 'now'})
  updated_at?: string;
}
