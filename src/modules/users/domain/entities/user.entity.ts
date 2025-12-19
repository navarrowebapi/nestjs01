import { randomUUID } from 'crypto';

export class User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    name: string,
    email: string,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static create(name: string, email: string): User {
    const now = new Date();
    return new User(
      randomUUID(),
      name,
      email,
      now,
      now,
    );
  }

  update(name?: string, email?: string): void {
    if (name) {
      this.name = name;
    }
    if (email) {
      this.email = email;
    }
    this.updatedAt = new Date();
  }
}

