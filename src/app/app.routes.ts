import { Routes } from '@angular/router';
import { FullscreenMapPage } from './pages/fullscreen-map-page/fullscreen-map-page';
import { Title } from '@angular/platform-browser';
import { HousePage } from './pages/house-page/house-page';
import { MarkersPage } from './pages/markers-page/markers-page';

export const routes: Routes = [
  {
    path: 'fullscreen-map',
    component: FullscreenMapPage,
    title: 'Fullscreen Map',
  },
  {
    path: 'markers-map',
    component: MarkersPage,
    title: 'Marcadores',
  },
  {
    path: 'house-map',
    component: HousePage,
    title: 'Propiedades disponibles',
  },
  {
    path: '**',
    redirectTo: 'fullscreen-map',
  },
];
