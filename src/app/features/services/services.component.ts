
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    { icon: 'bi-code-slash', title: 'Web Development',
      description: 'Responsive business websites, portals and web applications.' },
    { icon: 'bi-phone', title: 'Mobile App Development',
      description: 'Modern Android and iOS mobile applications.' },
    { icon: 'bi-palette', title: 'UI/UX Design',
      description: 'User-focused interfaces and engaging experiences.' },
    { icon: 'bi-cloud', title: 'Cloud Solutions',
      description: 'Cloud migration, hosting and infrastructure.' },
    { icon: 'bi-shield-check', title: 'Cybersecurity',
      description: 'Security assessments and application protection.' },
    { icon: 'bi-graph-up-arrow', title: 'Digital Marketing',
      description: 'SEO, online campaigns and digital growth strategies.' }
  ];
}
