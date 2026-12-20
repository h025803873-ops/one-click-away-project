import { Component, Input } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';

@Component({
  selector: 'app-encrypt-panel',
  imports: [PercentPipe, FileSizePipe],
  templateUrl: './encrypt-panel.component.html',
  styleUrl: './encrypt-panel.component.scss',
})
export class EncryptPanelComponent {
  @Input({ required: true }) files: FakeFile[] = [];
  @Input({ required: true }) percent = 0;
}