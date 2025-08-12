
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DeviceFormService, Device } from './device-form.service';

@Component({
  selector: 'app-device-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './device-form.html',
  styleUrl: './device-form.scss'
})
export class DeviceForm implements OnInit {
  deviceForm: FormGroup;
  isEditMode = false;
  deviceId: string | null = null;

  device: Device | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private deviceService: DeviceFormService
  ) {
    this.deviceForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      location: ['', Validators.required],
      purchase_date: ['', [Validators.required, DeviceForm.noFutureDateValidator]],
      in_use: [false],
      user_id: [1, Validators.required],
    });
  }

  static noFutureDateValidator(control: import('@angular/forms').AbstractControl) {
    if (!control.value) return null;
    const inputDate = new Date(control.value);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (inputDate > today) {
      return { futureDate: true };
    }
    return null;
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.deviceId = params.get('id');
      if (this.deviceId) {
        this.isEditMode = true;
        this.deviceService.getDevice(Number(this.deviceId)).subscribe(device => {
          this.device = device;

          setTimeout(() => {
            this.deviceForm.patchValue({
              name: device.name || '',
              location: device.location || '',
              purchase_date: device.purchase_date ? device.purchase_date.substring(0, 10) : '',
              in_use: !!device.in_use,
              user_id: device.user_id || 1,
            });
          });
        });
      }
    });
  }

  onSubmit() {
    if (this.deviceForm.valid) {
      const formValue = this.deviceForm.value;
      if (this.isEditMode && this.deviceId) {
        this.deviceService.updateDevice(Number(this.deviceId), formValue).subscribe(() => {
          this.router.navigate(['/devices']);
        });
      } else {
        this.deviceService.createDevice(formValue).subscribe(() => {
          this.router.navigate(['/devices']);
        });
      }
    } else {
      this.deviceForm.markAllAsTouched();
    }
  }

  get name() { return this.deviceForm.get('name'); }
  get location() { return this.deviceForm.get('location'); }
  get purchase_date() { return this.deviceForm.get('purchase_date'); }
  get in_use() { return this.deviceForm.get('in_use'); }

  onCancel() {
    this.router.navigate(['/devices']);
  }
}
