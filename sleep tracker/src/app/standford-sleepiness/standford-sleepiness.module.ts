import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StandfordSleepinessPageRoutingModule } from './standford-sleepiness-routing.module';

import { StandfordSleepinessPage } from './standford-sleepiness.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StandfordSleepinessPageRoutingModule
  ],
  declarations: [StandfordSleepinessPage]
})
export class StandfordSleepinessPageModule {}
