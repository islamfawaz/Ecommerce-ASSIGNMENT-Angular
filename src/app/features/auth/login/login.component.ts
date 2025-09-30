import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
	selector: 'app-login',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule, RouterLink],
	templateUrl: './login.component.html',
	styleUrls: ['./login.component.scss']
})
export class LoginComponent {
	private readonly fb = inject(FormBuilder);
	private readonly auth = inject(Auth);
	private readonly router = inject(Router);

	readonly form = this.fb.nonNullable.group({
		username: ['', [Validators.required]],
		password: ['', [Validators.required, Validators.minLength(6)]]
	});

	loading = false;
	error: string | null = null;

	submit(): void {
		if (this.form.invalid || this.loading) return;
		this.loading = true;
		this.error = null;
		this.auth.login(this.form.getRawValue()).subscribe({
			next: () => this.router.navigateByUrl('/products'),
			error: () => {
				this.error = 'Invalid credentials';
				this.loading = false;
			}
		});
	}
} 