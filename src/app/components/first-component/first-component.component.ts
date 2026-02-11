import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first-component',
  templateUrl: './first-component.component.html',
  styleUrls: ['./first-component.component.scss']
})
export class FirstComponentComponent implements OnInit {
  name: string = 'Angular';
  year: number = 2026;
  isVisible: boolean = true;
  items: string[] = ['Item 1', 'Item 2', 'Item 3'];

  constructor() { }

  ngOnInit(): void {
  }

}
