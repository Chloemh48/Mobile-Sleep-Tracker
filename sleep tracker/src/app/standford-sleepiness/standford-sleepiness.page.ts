import { Component, OnInit } from '@angular/core';
import {StanfordSleepinessData} from "../../data/stanford-sleepiness-data";
import {DataService} from "../data.service";
import { Location } from '@angular/common';
import {Router} from "@angular/router";
@Component({
  selector: 'app-standford-sleepiness',
  templateUrl: './standford-sleepiness.page.html',
  styleUrls: ['./standford-sleepiness.page.scss'],
})
export class StandfordSleepinessPage implements OnInit {

  scaleValues = StanfordSleepinessData.ScaleValues.slice(1);
  selectedValue!: number;

  constructor(private dateService: DataService, private location: Location, private router: Router) {

  }


  async logSleepinessData() {
    if (this.selectedValue !== undefined) {
      const sleepinessData = new StanfordSleepinessData(
        this.selectedValue + 1,
        this.dateService.sleepinessDate?.toDate(),
        String(this.dateService.sleepData?.id)
      );
      await this.dateService.saveSleepinessData(sleepinessData);
      this.location.back();
    }
  }

  ngOnInit() {
  }

}
