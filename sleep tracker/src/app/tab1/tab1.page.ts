import { Component } from '@angular/core';
import {DataService} from "../data.service";
import {SleepData} from "../../data/sleep-data";
import {Moment} from "moment";
import * as moment from "moment";
import {OvernightSleepData} from "../../data/overnight-sleep-data";
import {NavigationEnd, Router} from '@angular/router';
import {StanfordSleepinessData} from "../../data/stanford-sleepiness-data";
import {filter, Subscription} from "rxjs";

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {
  sleepData: OvernightSleepData[] = [];
  selected: Date | null = new Date();
  activeSleepData: OvernightSleepData | undefined;
  sleepDataOfSelectedDate: OvernightSleepData[] = [];
  sleepiness: StanfordSleepinessData[] = [];
  allSleepiness: StanfordSleepinessData[] = [];
  private routerSubscription: Subscription;
  constructor(private dataService: DataService, private router: Router) {
    this.dataService.getAllSleepData()
      .then(data => {
        this.sleepData = data;
        this.handleClickDate(moment());
        this.selected = moment().toDate();
      });

    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.dataService.getSleepinessData()
          .then(data => {
            this.allSleepiness = data;
          })
        this.dataService.getAllSleepData()
          .then(data => {
            this.sleepData = data;
            this.handleClickDate(moment());
            this.selected = moment().toDate();
          });
      });
  }


  getSleepinessDataByDate(sleepData: OvernightSleepData) {
    this.dataService.getSleepinessDataOfSleep(sleepData)
      .then(data => {
        if (data) {
          this.sleepiness =
            data.map(item => new StanfordSleepinessData(item['loggedValue'], item['loggedAt'], item['id']));
        }
      })
  }

  getSleepiness(sleepData: OvernightSleepData) {
    return this.allSleepiness.filter(item => {
      return item.sleepId === sleepData.id;
    }).map(item => new StanfordSleepinessData(item['loggedValue'], item['loggedAt'], item['id']));
  }

  getSleepinessOfSleep(sleepData: OvernightSleepData) {
    return this.dataService.getSleepinessDataOfSleep(sleepData);
  }

  handleClickDate(date: any) {
    this.activeSleepData = this.sleepData.find(item => {
      return moment(item['sleepStart']).isSame(date, 'day');
    });
    this.sleepDataOfSelectedDate = this.sleepData.filter(item => {
      return moment(item['sleepStart']).isSame(date, 'day');
    });
    this.getSleepinessDataByDate(date);
  }

  getStartDateString(sleepData:OvernightSleepData) {
    return sleepData ? moment(sleepData['sleepStart']).format('HH:mm') : '';
  }

  getEndDateString(sleepData:OvernightSleepData) {
    return sleepData ? moment(sleepData['sleepEnd']).format('HH:mm') : '';
  }

  getDuration(sleepData:OvernightSleepData): string {
    return moment(sleepData['sleepEnd']).from(sleepData['sleepStart'], true);
  }

  handleClickSleepiness(sleepData: OvernightSleepData) {
    if (this.selected) {
      this.dataService.sleepData = sleepData;
      this.dataService.sleepinessDate = moment(this.selected);
      this.router.navigate(['/standford-sleepiness']);
    }
  }
}
