import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  videoFile: File | null = null;
  videoUrl: string | null = null;
  annotations: any[] = [];

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.videoFile = file;
      this.videoUrl = URL.createObjectURL(file);
    }
  }

  uploadVideo() {
    if (!this.videoFile) {
      alert('Please select a video first!');
      return;
    }

    const formData = new FormData();
    formData.append('video', this.videoFile);

    this.http.post('http://localhost:5000/api/videos/upload', formData)
      .subscribe({
        next: (res: any) => {
          alert('✅ Video uploaded successfully!');
          console.log(res);
        },
        error: (err) => {
          alert('❌ Failed to upload video.');
          console.error(err);
        }
      });
  }
}
