
import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { DeviceListComponent } from './device-list.component';
import { DeviceForm } from './device-form/device-form';

export const routes: Routes = [
	{ path: '', component: LoginComponent },
	{ path: 'devices', component: DeviceListComponent },
	{ path: 'devices/new', component: DeviceForm },
	{ path: 'devices/:id/edit', component: DeviceForm },
];
