import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import {SleepService} from "../../services/sleep.service";
import {OvernightSleepData} from "../../data/overnight-sleep-data";
import {DataService} from "../data.service";
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {

  sleepState: 'ready' | 'sleeping' | 'pause' | 'finish' = 'ready';
  startTime: Date | null = null;
  lastTime: Date | null = null;
  currentTime: Date | null = new Date();
  totalDuration: number = 0;
  timer: any = null;
  counterTimer: any = null;
  constructor(
    private dataService: DataService,
    private sleepService: SleepService,
    public alertController: AlertController) {

  }

  ionViewDidEnter() {
    this.currentTime = new Date();

    this.counterTimer = setInterval(() => {
      console.log('update time')
      this.currentTime = new Date();
    }, 60000);
  }

  ionViewDidLeave() {
    clearInterval(this.counterTimer);
  }

  startSleep() {
    if (this.sleepState === 'ready') {
      this.startTime = new Date();
      this.lastTime = new Date();
      this.sleepState = 'sleeping';
      this.timer = setTimeout(() => {
        this.updateTotalDuration();
      }, 1000);
    }
  }

  updateTotalDuration() {
    clearTimeout(this.timer);
    const currentTime = new Date();
    const diff = currentTime.getTime() - this.lastTime?.getTime()!;
    this.totalDuration += diff;
    this.lastTime = new Date();
    this.timer = setTimeout(() => {
      this.updateTotalDuration();
    }, 1000);

  }

  secondsToHHMM(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    const hoursStr = hours.toString().padStart(2, '0');
    const minutesStr = minutes.toString().padStart(2, '0');
    const secondsStr = remainingSeconds.toString().padStart(2, '0');

    return `${hoursStr}:${minutesStr}:${secondsStr}`;
  }

  get durationStr() {
    return this.secondsToHHMM(Math.ceil(this.totalDuration / 1000));
  }

  pauseSleep() {
    clearTimeout(this.timer);
    this.sleepState = 'pause';
  }

  goOnSleep() {
    this.lastTime = new Date();
    this.timer = setTimeout(() => {
      this.updateTotalDuration();
    }, 1000);
    this.sleepState = 'sleeping';
  }

  async stopSleep() {
    clearTimeout(this.timer);
    const alert = await this.alertController.create({
      header: 'Stop Sleep',
      message: 'Do you want to stop the sleep?',
      buttons: [
        {
          text: 'Go on Sleep',
          role: 'cancel',
          cssClass: 'secondary',
          handler: (blah) => {
            this.lastTime = new Date();
            this.timer = setTimeout(() => {
              this.updateTotalDuration();
            }, 1000);
            this.sleepState = 'sleeping';
          },
        },
        {
          text: 'Stop Now',
          handler: () => {
            clearTimeout(this.timer);
            this.sleepState = 'finish';
            const endTime = new Date();
            const sleepData = new OvernightSleepData(this.startTime!, endTime);
            this.sleepService
              .logOvernightData(
                sleepData
              );
            this.sleepState = 'ready';
            this.totalDuration = 0;
            this.dataService.saveSleepData(sleepData);
          },
        },
      ],
    });

    await alert.present();
  }
}
