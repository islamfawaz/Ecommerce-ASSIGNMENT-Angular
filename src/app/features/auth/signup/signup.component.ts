import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
	selector: 'app-signup',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule],
	templateUrl: './signup.component.html',
	styleUrls: ['./signup.component.scss']
})
export class SignUpComponent {
	private readonly fb = inject(FormBuilder);
	private readonly auth = inject(Auth);
	private readonly router = inject(Router);

	readonly form = this.fb.nonNullable.group({
		username: ['', [Validators.required]],
		email: ['', [Validators.required, Validators.email]],
		password: ['', [Validators.required, Validators.minLength(6)]]
	});

	loading = false;
	error: string | null = null;

	submit(): void {
		if (this.form.invalid || this.loading) return;
		this.loading = true;
		this.error = null;
		this.auth.register(this.form.getRawValue() as any).subscribe({
			next: () => this.router.navigateByUrl('/products'),
			error: () => {
				this.error = 'Registration failed';
				this.loading = false;
			}
		});
	}
} 