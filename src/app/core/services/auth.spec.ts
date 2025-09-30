import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { Auth, AuthUser } from './auth';

describe('Auth', () => {
  let service: Auth;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(Auth);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and persist user', () => {
    const mockUser: AuthUser = { username: 'alice', token: 'jwt-token' };
    service.login({ username: 'alice', password: 'secret123' }).subscribe(u => {
      expect(u).toEqual(mockUser);
      expect(service.user()).toEqual(mockUser);
      expect(localStorage.getItem('auth_user')).toBe(JSON.stringify(mockUser));
    });

    const req = httpMock.expectOne('/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockUser);
  });

  it('should logout', () => {
    service.logout();
    expect(service.user()).toBeNull();
    expect(localStorage.getItem('auth_user')).toBeNull();
  });
});
