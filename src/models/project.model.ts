import {Entity, model, property} from '@loopback/repository';

@model()
export class Project extends Entity {
  @property({id: true, generated: true})
  id?: number;

  @property({required: true})
  user_id: number;

  @property({required: true})
  name: string;

  @property()
  description?: string;

  @property({type: 'date', defaultFn: 'now'})
  created_at?: string;

  @property({type: 'date', defaultFn: 'now'})
  updated_at?: string;
}
