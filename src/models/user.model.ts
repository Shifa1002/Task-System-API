import {Entity, model, property} from '@loopback/repository';

@model()
export class User extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
    index: {unique: true},
  })
  email: string;

  @property({
    type: 'string',
    required: true,
  })
  password: string;

  @property({
    type: 'string',
  })
  firstName?: string;

  @property({
    type: 'string',
  })
  lastName?: string;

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

  constructor(data?: Partial<User>) {
    super(data);
  }
}
