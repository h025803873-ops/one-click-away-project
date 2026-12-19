import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';

@Component({
  selector: 'app-file-row',
  imports: [NgClass, FileSizePipe],
  templateUrl: './file-row.component.html',
  styleUrl: './file-row.component.scss'
})
export class FileRowComponent {
  @Input({ required: true }) file!: FakeFile;
}
