
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  };

  submitContact(): void {
    if (!this.contact.name.trim() || !this.contact.email.trim() ||
        !this.contact.message.trim()) {
      alert('Please complete the required fields.');
      return;
    }

    console.log('Contact request:', this.contact);
    alert('Form captured locally. Backend submission will be connected later.');

    this.contact = {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    };
  }
}
