import { Component } from '@angular/core';
import { FileManager } from "../../component/file-manager/file-manager";

@Component({
  selector: 'app-upload',
  imports: [FileManager],
  templateUrl: './upload.html',
  styleUrl: './upload.scss'
})
export class Upload {

}
