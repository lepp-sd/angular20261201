/*
* File: element-component.ts
* Author: Peter Polszkie
* Copyright: 2026, Mr Polszkie
* Group: Szoft II-E
* Date: 2021-12-01
* Github: https://github.com/lepp-sd/
* Licenc: MIT
*/


import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('periodusos');
}
