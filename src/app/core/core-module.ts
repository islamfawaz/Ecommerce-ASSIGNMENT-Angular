import { importProvidersFrom } from '@angular/core';
import { HttpClientModule, HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './services/auth';

const authInterceptor: HttpInterceptorFn = (req, next) => {
	const auth = inject(Auth);
	const user = auth.user();
	if (user?.token) {
		const cloned = req.clone({ setHeaders: { Authorization: `Bearer ${user.token}` } });
		return next(cloned);
	}
	return next(req);
};

export const coreProviders = [
	importProvidersFrom(HttpClientModule),
	provideHttpClient(
		withInterceptors([
			authInterceptor
		])
	)
];
