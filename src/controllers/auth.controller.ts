import {inject} from '@loopback/core';
import {
  get,
  HttpErrors,
  post,
  requestBody,
  Response,
  RestBindings,
} from '@loopback/rest';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import {User} from '../models/user.model';
import {UserRepository} from '../repositories/user.repository';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export class AuthController {
  constructor(
    @inject('repositories.UserRepository')
    public userRepository: UserRepository,
  ) { }

  @post('/auth/register')
  async register(
    @requestBody({
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              email: {type: 'string'},
              password: {type: 'string'},
              firstName: {type: 'string'},
              lastName: {type: 'string'},
            },
            required: ['email', 'password'],
          },
        },
      },
    })
    userData: RegisterRequest,
  ): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: {email: userData.email},
    });

    if (existingUser) {
      throw new HttpErrors.Conflict('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Create user
    const user = await this.userRepository.create({
      email: userData.email,
      password: hashedPassword,
      firstName: userData.firstName,
      lastName: userData.lastName,
    });

    // Remove password from response
    const {password, ...userWithoutPassword} = user;
    return userWithoutPassword as User;
  }

  @post('/auth/login')
  async login(
    @requestBody({
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              email: {type: 'string'},
              password: {type: 'string'},
            },
            required: ['email', 'password'],
          },
        },
      },
    })
    credentials: LoginRequest,
    @inject(RestBindings.Http.RESPONSE) response: Response,
  ): Promise<{token: string; user: Partial<User>}> {
    // Find user
    const user = await this.userRepository.findOne({
      where: {email: credentials.email},
    });

    if (!user) {
      throw new HttpErrors.Unauthorized('Invalid credentials');
    }

    // Check password
    const isValidPassword = await bcrypt.compare(
      credentials.password,
      user.password,
    );

    if (!isValidPassword) {
      throw new HttpErrors.Unauthorized('Invalid credentials');
    }

    // Generate JWT token
    const token = jwt.sign(
      {userId: user.id, email: user.email},
      process.env.JWT_SECRET || 'your-secret-key',
      {expiresIn: '24h'},
    );

    // Remove password from response
    const {password, ...userWithoutPassword} = user;

    return {
      token,
      user: userWithoutPassword,
    };
  }

  @get('/auth/me')
  async getCurrentUser(
    @inject(RestBindings.Http.REQUEST) request: any,
  ): Promise<Partial<User>> {
    // This would typically use JWT middleware to get current user
    // For now, return a placeholder
    const userId = request.user?.id;
    if (!userId) {
      throw new HttpErrors.Unauthorized('Not authenticated');
    }

    const user = await this.userRepository.findById(userId);
    const {password, ...userWithoutPassword} = user;
    return userWithoutPassword;
  }
}
