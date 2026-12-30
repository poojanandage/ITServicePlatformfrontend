import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {
  plans = [
    {
      name: 'Starter',
      price: '₹9,999',
      description: 'For small businesses',
      features: ['Basic website', 'Responsive design', 'Contact form', 'Basic support']
    },
    {
      name: 'Professional',
      price: '₹24,999',
      description: 'For growing businesses',
      features: ['Custom website', 'Advanced design', 'Admin dashboard', 'Priority support']
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For larger organizations',
      features: ['Custom applications', 'Advanced integrations', 'Dedicated team', 'Ongoing support']
    }
  ];
}