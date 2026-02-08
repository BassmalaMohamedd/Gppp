import { Component, ElementRef, ViewChild, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { SupabaseService } from '../../../services/supabase.service';

@Component({
  selector: 'app-sign-to-text',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './sign-to-text.html',
  styleUrl: './sign-to-text.scss',
})
export class SignToText implements OnDestroy {
  supabase = inject(SupabaseService);
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  isStreaming = false;
  stream: MediaStream | null = null;
  translationText = ''; // Placeholder for now

  async toggleCamera() {
    if (this.isStreaming) {
      this.stopCamera();
    } else {
      await this.startCamera();
    }
  }

  async startCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (this.videoElement && this.videoElement.nativeElement) {
        this.videoElement.nativeElement.srcObject = this.stream;
        this.isStreaming = true;

        // Mock translation simulation
        this.simulateTranslation();
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Could not access camera. Please allow camera permissions.');
    }
  }

  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.videoElement && this.videoElement.nativeElement) {
      this.videoElement.nativeElement.srcObject = null;
    }
    this.isStreaming = false;
  }

  simulateTranslation() {
    if (!this.isStreaming) return;

    // Just a mock loop to show text appearing
    setTimeout(() => {
      if (this.isStreaming) {
        this.translationText += " Hello ";
        this.simulateTranslation();
      }
    }, 3000);
  }

  async saveResult() {
    if (!this.translationText) return;
    try {
      const { data: { user } } = await this.supabase.user;
      if (user) {
        await this.supabase.saveTranslation(user.id, 'sign_to_text', 'Video Stream', this.translationText);
        alert('Translation saved to history!');
      } else {
        alert('Please login to save results.');
      }
    } catch (e) {
      console.error('Error saving translation', e);
    }
  }

  ngOnDestroy() {
    this.stopCamera();
  }
}
