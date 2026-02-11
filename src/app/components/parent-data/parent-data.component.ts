import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-parent-data',
  templateUrl: './parent-data.component.html',
  styleUrls: ['./parent-data.component.scss']
})
export class ParentDataComponent implements OnInit {

  @Input() userName: string = '';
  @Input() userData!: {email: string, age: number, role: string};

  constructor() { }

  ngOnInit(): void {
  }

}
