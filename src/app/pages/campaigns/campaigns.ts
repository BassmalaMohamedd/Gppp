import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="pt-24 pb-12 min-h-screen relative z-10">
        <div class="max-w-screen-xl mx-auto px-4">
            <h1 class="text-4xl md:text-5xl font-extrabold text-white text-center mb-12">
                <span class="bg-clip-text text-transparent bg-gradient-to-r from-primary to-yellow-400">
                    {{ 'Community Campaigns' | translate }}
                </span>
            </h1>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Campaign 1 -->
                <div class="glass-card p-6 rounded-2xl border border-gray-700 hover:border-primary transition-all duration-300 group">
                    <div class="h-48 rounded-xl bg-gray-800 mb-6 overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                             alt="Workshop" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                        <div class="absolute top-4 right-4 bg-primary text-secondary text-xs font-bold px-3 py-1 rounded-full">
                            {{ 'Active' | translate }}
                        </div>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {{ 'Sign Language Basics Workshop' | translate }}
                    </h3>
                    <p class="text-gray-400 mb-4 line-clamp-3">
                        {{ 'WorkshopDescription' | translate }}
                    </p>
                    <button class="w-full py-2 rounded-lg bg-gray-700 text-white font-medium hover:bg-primary hover:text-secondary transition-colors">
                        {{ 'Learn More' | translate }}
                    </button>
                </div>

                <!-- Campaign 2 -->
                <div class="glass-card p-6 rounded-2xl border border-gray-700 hover:border-primary transition-all duration-300 group">
                    <div class="h-48 rounded-xl bg-gray-800 mb-6 overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                             alt="Deaf Awareness" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                        <div class="absolute top-4 right-4 bg-primary text-secondary text-xs font-bold px-3 py-1 rounded-full">
                            {{ 'Upcoming' | translate }}
                        </div>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {{ 'Deaf Awareness Week' | translate }}
                    </h3>
                    <p class="text-gray-400 mb-4 line-clamp-3">
                        {{ 'AwarenessDescription' | translate }}
                    </p>
                    <button class="w-full py-2 rounded-lg bg-gray-700 text-white font-medium hover:bg-primary hover:text-secondary transition-colors">
                        {{ 'Join Event' | translate }}
                    </button>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .glass-card {
        background: rgba(17, 24, 39, 0.7);
        backdrop-filter: blur(12px);
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    }
  `]
})
export class CampaignsComponent {
  translationService = inject(TranslationService);
}
