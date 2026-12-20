import { Component, Input } from '@angular/core';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';
import { WindowsPathPipe } from '../../../shared/pipes/windows-path.pipe';

@Component({
  selector: 'app-file-row',
  imports: [FileSizePipe, WindowsPathPipe],
  templateUrl: './file-row.component.html',
  styleUrl: './file-row.component.scss'
})
export class FileRowComponent {
  @Input({ required: true }) file!: FakeFile;
}