/*
* File: app.routes.ts
* Author: Peter Polszkie
* Copyright: 2026, Mr Polszkie
* Group: Szoft II-E
* Date: 2021-12-01
* Github: https://github.com/lepp-sd/
* Licenc: MIT
*/


import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { ElementComponent } from './element-component/element-component';

export const routes: Routes = [
    { path: '', component: HomeComponent},
    { path: 'home', component: HomeComponent},
    { path: 'about', component: AboutComponent},
    { path: 'element', component: ElementComponent},


];
