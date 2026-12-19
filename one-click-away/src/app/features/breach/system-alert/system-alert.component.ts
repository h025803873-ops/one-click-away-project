import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SystemAlert } from '../../../core/models/system-alert.model';

@Component({
  selector: 'app-system-alert',
  imports: [],
  templateUrl: './system-alert.component.html',
  styleUrl: './system-alert.component.scss'
})
export class SystemAlertComponent {
  @Input({ required: true }) alert!: SystemAlert;
  @Output() showInLog = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

    onShowInLog(): void {
    this.showInLog.emit();
    this.closed.emit();
  }
    onClose(): void {
    this.closed.emit();
  }
}

