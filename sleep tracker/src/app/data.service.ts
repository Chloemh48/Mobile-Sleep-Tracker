import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import {SleepData} from "../data/sleep-data";
import {OvernightSleepData} from "../data/overnight-sleep-data";
import {Moment} from "moment";
import {StanfordSleepinessData} from "../data/stanford-sleepiness-data";
import * as moment from "moment";
@Injectable({
  providedIn: 'root'
})
export class DataService {
  sleepinessDate: Moment | undefined;
  sleepData: OvernightSleepData | undefined;
  constructor() { }

  async getAllSleepData(): Promise<OvernightSleepData[]> {
    const {value} = await Preferences.get({key: 'sleepData'});
    if (!value) {
      return [];
    }
    let result = JSON.parse(value) as OvernightSleepData[];

    return result;
  }

  async saveSleepData(data: OvernightSleepData) {
    const all = await this.getAllSleepData();
    all.push(data);
    await Preferences.set({key: 'sleepData', value: JSON.stringify(all)});
  }


  async getSleepinessDataOfSleep(sleep: OvernightSleepData): Promise<StanfordSleepinessData[]> {
    const all = await this.getSleepinessData();
    return all.filter(item => item.id === sleep.id);
  }
  async getSleepinessDataByDate(date: Moment): Promise<StanfordSleepinessData[]> {
    const all = await this.getSleepinessData();
    return all.filter(item => date.isSame(item.loggedAt, 'day'));
  }
  async getSleepinessData(): Promise<StanfordSleepinessData[]> {
    const {value} = await Preferences.get({key: 'sleepinessData'});
    if (!value) {
      return [];
    }
    return JSON.parse(value) as StanfordSleepinessData[];
  }
  async saveSleepinessData(data: StanfordSleepinessData) {
    let all = await this.getSleepinessData();
    all.push(data);
    await Preferences.set({key: 'sleepinessData', value: JSON.stringify(all)});
  }

}
