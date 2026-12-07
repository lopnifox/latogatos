/*
* File: app.ts
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
