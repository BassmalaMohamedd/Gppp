import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  supabase = inject(SupabaseService);
  router = inject(Router);
  isEditing = false;
  loading = false;

  user: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specificNeeds: '',
    bio: '',
    languagePreference: 'Arabic',
    location: 'Cairo, Egypt',
    joinedAt: null,
    social: {
      twitter: '@username',
      linkedin: 'linkedin.com/in/username'
    },
    stats: {
      completedLessons: 12,
      totalLessons: 48,
      quizScore: 850,
      streak: 5
    }
  };

  translationHistory: any[] = [];
  userLicenses: any[] = [];

  async ngOnInit() {
    this.loading = true;
    try {
      // Check for session first
      const { data: sessionData } = await this.supabase.client.auth.getSession();
      const sessionUser = sessionData?.session?.user;

      if (sessionUser) {
        const u = sessionUser as any;
        this.user.email = u.email || this.user.email;
        this.user.firstName = u.firstName || this.user.firstName;
        this.user.lastName = u.lastName || this.user.lastName;
        this.user.phone = u.phone || this.user.phone;
        this.user.joinedAt = u.joinedAt ? new Date(u.joinedAt) : this.user.joinedAt;

        // Ensure other metadata fields from profile are also mapped if they exist in sessionUser
        this.user.bio = u.bio || this.user.bio;
        this.user.location = u.location || this.user.location;
        this.user.specificNeeds = u.specificNeeds || this.user.specificNeeds;
        this.user.languagePreference = u.languagePreference || this.user.languagePreference;
        if (u.social) this.user.social = { ...this.user.social, ...u.social };

        // Fetch profile data from 'profiles' table for extra details
        const { data } = await this.supabase.client.from('profiles').select().eq('id', u.id);
        if (data && data.length > 0) {
          this.user = { ...this.user, ...data[0] };
        }

        // Fetch actual completion stats
        const { data: progress } = await this.supabase.getUserProgress(u.id);
        if (progress) {
          this.user.stats.completedLessons = progress.length;
        }

        const { data: allLessons } = await this.supabase.getLessons();
        if (allLessons) {
          this.user.stats.totalLessons = allLessons.length;
        }

        // Fetch history
        const { data: history } = await this.supabase.getTranslationHistory(u.id);
        if (history) {
          this.translationHistory = history;
        }

        // Fetch licenses
        const { data: licenses } = await this.supabase.getUserLicenses(u.id);
        if (licenses) {
          this.userLicenses = licenses;
        }
      }

      // Listen for auth/user updates
      this.supabase.client.auth.onAuthStateChange((event, session) => {
        if (event === 'USER_UPDATED' && session?.user) {
          this.user = { ...this.user, ...session.user };
        }
      });
    } catch (e) {
      console.error('Profile fetch error', e);
    } finally {
      this.loading = false;
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  async saveProfile() {
    this.loading = true;
    try {
      const { data: { user } } = await this.supabase.user;
      if (user) {
        const { data } = await this.supabase.client.from('profiles').select().eq('id', user.id);

        const profileData = {
          id: user.id,
          firstName: this.user.firstName,
          lastName: this.user.lastName,
          phone: this.user.phone,
          specificNeeds: this.user.specificNeeds,
          bio: this.user.bio,
          languagePreference: this.user.languagePreference,
          location: this.user.location,
          social: this.user.social
        };

        if (!data || data.length === 0) {
          await this.supabase.client.from('profiles').insert(profileData);
        } else {
          await this.supabase.client.from('profiles').update(profileData).eq('id', user.id);
        }

        // Also update the session user data if possible in mock
        const session = JSON.parse(localStorage.getItem('mock_session') || '{}');
        if (session.user) {
          session.user = { ...session.user, ...profileData };
          localStorage.setItem('mock_session', JSON.stringify(session));
        }

        // Update the master user list in mock
        const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
        const userIdx = users.findIndex((u: any) => u.id === user.id);
        if (userIdx !== -1) {
          users[userIdx] = { ...users[userIdx], ...profileData };
          localStorage.setItem('mock_users', JSON.stringify(users));
        }

        alert('Profile saved successfully!');
        this.isEditing = false;
      } else {
        alert('You must be logged in to save profile.');
      }
    } catch (e) {
      console.error('Profile save error', e);
      alert('Failed to save profile.');
    } finally {
      this.loading = false;
    }
  }
  async logout() {
    await this.supabase.signOut();
    this.router.navigate(['/']);
  }
}
