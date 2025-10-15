import {Entity, model, property} from '@loopback/repository';

@model()
export class Todo extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'number',
    required: true,
  })
  user_id: number;

  @property({
    type: 'string',
    required: true,
  })
  title: string;

  @property({
    type: 'string',
  })
  description?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  is_completed?: boolean;

  @property({
    type: 'date',
    defaultFn: 'now',
  })
  created_at?: string;

  @property({
    type: 'date',
    defaultFn: 'now',
  })
  updated_at?: string;

  constructor(data?: Partial<Todo>) {
    super(data);
  }
}
