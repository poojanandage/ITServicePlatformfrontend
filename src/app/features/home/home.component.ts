
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  services = [
    {
      icon: 'bi-code-slash',
      title: 'Web Development',
      description: 'Modern, responsive and scalable websites for your business.'
    },
    {
      icon: 'bi-phone',
      title: 'Mobile App Development',
      description: 'Powerful mobile applications for Android and iOS.'
    },
    {
      icon: 'bi-palette',
      title: 'UI/UX Design',
      description: 'Beautiful and user-friendly digital experiences.'
    },
    {
      icon: 'bi-cloud',
      title: 'Cloud Solutions',
      description: 'Secure, reliable and scalable cloud infrastructure.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Cybersecurity',
      description: 'Protect your applications, systems and business data.'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Digital Marketing',
      description: 'Grow your online visibility and reach more customers.'
    }
  ];
}
