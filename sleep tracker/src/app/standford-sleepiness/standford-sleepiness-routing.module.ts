import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StandfordSleepinessPage } from './standford-sleepiness.page';

const routes: Routes = [
  {
    path: '',
    component: StandfordSleepinessPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StandfordSleepinessPageRoutingModule {}
