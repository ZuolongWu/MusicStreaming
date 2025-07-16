import { Component, signal } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { FileService } from '../../services/file-service';
import { saveAs } from 'file-saver';
import { FormsModule } from '@angular/forms';
import { DbService } from '../../services/db-service';

@Component({
  selector: 'app-file-manager',
  imports: [FormsModule],
  templateUrl: './file-manager.html',
  styleUrl: './file-manager.scss'
})
export class FileManager {
  song_name = signal('');
  artist_name = signal('');
  error = signal('');

  filenames: string[] = [];
  fileStatus = {status:'', requestType:'', percent:0};

  constructor(private fileService: FileService, private dbService: DbService) {}

  // define a function to upload files
  async onUploadFiles(files: FileList): Promise<void> {
    if (this.song_name() === '' || this.artist_name() === '') {
      this.error.set('Song name and artist name cannot be empty');
      return;
    }
    this.error.set('');
    
    let id = await this.dbService.postMusic(this.artist_name(), this.song_name())
        
    const formData = new FormData();

    for (const file of files) {formData.append('files', file, id + '.mp3');}
    
    this.fileService.upload(formData).subscribe(
      event => {
        console.log(event);
        this.reportProgress(event);
      },
      (error: HttpErrorResponse) => {
        console.log(error);
      }
    );
  }

  // define a function to download files
  onDownloadFile(filename: string): void {
    this.fileService.download(filename).subscribe(
      event => {
        console.log(event);
        this.reportProgress(event);
      },
      (error: HttpErrorResponse) => {
        console.log(error);
      }
    );
  }

  sanitizeEvent(event: Event): FileList{
    return (event.target as HTMLInputElement).files!
  }

  private reportProgress(httpEvent: HttpEvent<string[] | Blob>) {
    switch(httpEvent.type) {
      case HttpEventType.UploadProgress:
        this.updateStatus(httpEvent.loaded, httpEvent.total!, 'Uploading... ');
        break;

      case HttpEventType.DownloadProgress:
        this.updateStatus(httpEvent.loaded, httpEvent.total!, 'Downloading... ');
        break;

      case HttpEventType.ResponseHeader:
        console.log('Header returned ', httpEvent);
        break;

      case HttpEventType.Response:
        this.fileStatus.status = 'done'

        // If upload
        if (httpEvent.body instanceof Array) {
          for (const filename of httpEvent.body){
            this.filenames.unshift(filename);
          }
        }

        // If downloaded
        else {
          saveAs(
            new File([httpEvent.body!], 
              httpEvent.headers.get('File-Name')!, 
              {type: `${httpEvent.headers.get('Content-Type')};charset=utf-8`}));

          // saveAs(
          //   new Blob([httpEvent.body!], 
          //     { type: `${httpEvent.headers.get('Content-Type')};charset=utf-8`}),
          //     httpEvent.headers.get('File-Name'));
        }
        break;

      default:
        console.log(httpEvent);
        break;
    }
  }

  private updateStatus(loaded: number, total: number, requestType: string) {
    this.fileStatus.status = 'progress';
    this.fileStatus.requestType = requestType;
    this.fileStatus.percent = Math.round(100 * (loaded / total));
  }

}

