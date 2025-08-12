  onToggleStatus(device: Device) {
    if (!device.id) return;
    this.http.patch(`http://localhost:8000/api/devices/${device.id}/use`, {}).subscribe({
      next: (data: any) => {
        device.in_use = !device.in_use;
        this.applyFilters();
      },
      error: (err) => {
        console.error('Erro ao mudar status:', err);
        alert('Erro ao mudar status do dispositivo.');
      }
    });
  }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';


export interface Device {
  id?: number;
  name: string;
  location: string;
  purchase_date: string;
  in_use: boolean;
  user_id?: number;
}

@Component({
  selector: 'app-device-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './device-list.component.html',
  styleUrls: ['./device-list.component.scss']
})
export class DeviceListComponent implements OnInit {
  formatDateBR(dateStr: string): string {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('T')[0].split('-');
    return `${day}/${month}/${year}`;
  }
  devices: Device[] = [];
  filteredDevices: Device[] = [];
  search = '';
  locationFilter = 'Todas as Localizações';
  deviceTypeFilter = 'Todos os Dispositivos';
  statusFilter: string = '';
  purchaseStart: string = '';
  purchaseEnd: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get<any>('http://localhost:8000/api/devices').subscribe({
      next: (data) => {
        console.log('Resposta do backend:', data);
        this.devices = data.data || [];
        this.applyFilters();
      },
      error: (err) => {
        console.error('Erro ao buscar dispositivos:', err);
      }
    });
  }

  onEditDevice(device: Device) {
    if (device.id) {
      this.router.navigate(['/devices', device.id, 'edit']);
    }
  }

  onAddDevice() {
    this.router.navigate(['/devices/new']);
  }

  applyFilters() {
    this.filteredDevices = this.devices.filter(device => {
      const matchesSearch = !this.search || device.name.toLowerCase().includes(this.search.toLowerCase());
      const matchesLocation = this.locationFilter === 'Todas as Localizações' || device.location === this.locationFilter || !device.location;
      const matchesType = this.deviceTypeFilter === 'Todos os Dispositivos' || device.name === this.deviceTypeFilter || !device.name;
      const matchesStatus = this.statusFilter === '' || String(device.in_use) === this.statusFilter;
      const purchaseDate = device.purchase_date ? device.purchase_date.substring(0, 10) : '';
      const matchesStart = !this.purchaseStart || purchaseDate >= this.purchaseStart;
      const matchesEnd = !this.purchaseEnd || purchaseDate <= this.purchaseEnd;
      return matchesSearch && matchesLocation && matchesType && matchesStatus && matchesStart && matchesEnd;
    });
  }


  get pagedDevices() {
    return this.filteredDevices;
  }

  onDeleteDevice(device: Device) {
    if (!device.id) return;
    this.http.delete(`http://localhost:8000/api/devices/${device.id}`).subscribe({
      next: () => {
        this.http.get<any>('http://localhost:8000/api/devices').subscribe({
          next: (data) => {
            this.devices = data.data || [];
            this.applyFilters();
            alert('Dispositivo excluído com sucesso!');
          },
          error: (err) => {
            console.error('Erro ao atualizar lista:', err);
            alert('Dispositivo excluído, mas houve erro ao atualizar a lista.');
          }
        });
      },
      error: (err) => {
        console.error('Erro ao excluir dispositivo:', err);
        let msg = 'Erro ao excluir dispositivo.';
        if (err && err.error && err.error.message) msg += '\n' + err.error.message;
        alert(msg);
      }
    });
  }

  onToggleStatus(device: Device) {
    if (!device.id) return;
    this.http.post(`http://localhost:8000/api/devices/${device.id}/use`, {}).subscribe({
      next: (data: any) => {
        device.in_use = !device.in_use;
        this.applyFilters();
      },
      error: (err: any) => {
        console.error('Erro ao mudar status:', err);
        alert('Erro ao mudar status do dispositivo.');
      }
    });
  }
}
