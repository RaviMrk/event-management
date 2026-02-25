import { register, login, _resetUsers, _getUserCount } from '../services/authService';

beforeEach(() => {
  _resetUsers();
});

describe('authService', () => {
  describe('register', () => {
    it('should register a new user and return user + token', async () => {
      const result = await register('Alice', 'alice@example.com', 'password123');

      expect(result.user).toMatchObject({
        name: 'Alice',
        email: 'alice@example.com',
      });
      expect(result.user.id).toBeTruthy();
      expect(result.token).toBeTruthy();
      expect(_getUserCount()).toBe(1);
    });

    it('should normalize email to lowercase', async () => {
      const result = await register('Bob', 'BOB@Example.COM', 'password123');
      expect(result.user.email).toBe('bob@example.com');
    });

    it('should reject duplicate registration by email', async () => {
      await register('Alice', 'alice@example.com', 'password123');
      await expect(register('Alice 2', 'alice@example.com', 'pass456')).rejects.toThrow(
        'An account with this email already exists',
      );
      expect(_getUserCount()).toBe(1);
    });

    it('should reject duplicate registration regardless of email case', async () => {
      await register('Alice', 'alice@example.com', 'password123');
      await expect(register('Alice 2', 'ALICE@EXAMPLE.COM', 'pass456')).rejects.toThrow(
        'An account with this email already exists',
      );
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      await register('Alice', 'alice@example.com', 'password123');
    });

    it('should login with correct credentials', async () => {
      const result = await login('alice@example.com', 'password123');
      expect(result.user).toMatchObject({
        name: 'Alice',
        email: 'alice@example.com',
      });
      expect(result.token).toBeTruthy();
    });

    it('should login regardless of email case', async () => {
      const result = await login('ALICE@Example.com', 'password123');
      expect(result.user.email).toBe('alice@example.com');
    });

    it('should reject login with wrong password', async () => {
      await expect(login('alice@example.com', 'wrongpassword')).rejects.toThrow(
        'Invalid email or password',
      );
    });

    it('should reject login with non-existent email', async () => {
      await expect(login('nobody@example.com', 'password123')).rejects.toThrow(
        'Invalid email or password',
      );
    });
  });
});
