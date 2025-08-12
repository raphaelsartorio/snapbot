import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Device {
	id?: number;
	name: string;
	location: string;
	purchase_date: string;
	in_use: boolean;
	user_id: number;
}

@Injectable({ providedIn: 'root' })
export class DeviceFormService {
	private apiUrl = 'http://localhost:8000/api/devices';

	constructor(private http: HttpClient) {}

	getDevices(page: number = 1): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}?page=${page}`);
	}

	getDevice(id: number): Observable<Device> {
		return this.http.get<Device>(`${this.apiUrl}/${id}`);
	}

	createDevice(device: Device): Observable<Device> {
		return this.http.post<Device>(this.apiUrl, device);
	}

	updateDevice(id: number, device: Partial<Device>): Observable<Device> {
		return this.http.put<Device>(`${this.apiUrl}/${id}`, device);
	}

	deleteDevice(id: number): Observable<any> {
		return this.http.delete<any>(`${this.apiUrl}/${id}`);
	}

	patchUse(id: number): Observable<Device> {
		return this.http.patch<Device>(`${this.apiUrl}/${id}/use`, {});
	}
}
