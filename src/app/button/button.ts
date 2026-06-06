import { Component } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  count = 0;
  habibi() {
    console.log('this fucntion is inside onclick function');
    this.count++;
    console.log(this.count);
  }
  onclick() {
    alert('button clicked');
    this.habibi();
  }
}
