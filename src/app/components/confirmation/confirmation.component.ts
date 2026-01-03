import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  name = '';
  total = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const state = history.state;

    if (state && state.name && state.total) {
      this.name = state.name;
      this.total = state.total;
    }
  }

  backToProducts(): void {
    this.router.navigate(['/']);
  }
}
