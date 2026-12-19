import { Component, Input } from '@angular/core';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileRowComponent } from '../file-row/file-row.component';

@Component({
  selector: 'app-files-panel',
  imports: [FileRowComponent],
  templateUrl: './files-panel.component.html',
  styleUrl: './files-panel.component.scss'
})
export class FilesPanelComponent {
  @Input({ required: true }) files!: FakeFile[];
    @Input({ required: true }) deletedCount!: number;
}
