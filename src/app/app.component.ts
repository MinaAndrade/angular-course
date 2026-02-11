import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  userName: string = 'John Doe';

  userData = {
    email: 'john.doe@example.com',
    role: 'Admin',
    age: 30
  };

  title = 'angular-course';
}
