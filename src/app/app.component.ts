import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { profile } from './profile';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  p = profile;
  year = new Date().getFullYear();
  form = { name: '', email: '', message: '' };
  status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async send() {
    const { name, email, message } = this.form;
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim() || message.length > 3000) {
      this.status.set('error');
      return;
    }
    this.status.set('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${this.p.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message, _subject: `Portfolio message from ${name}`, _template: 'table', _captcha: 'false' }),
      });
      if (!res.ok) throw new Error();
      this.form = { name: '', email: '', message: '' };
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
