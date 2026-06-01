import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientService } from './@services/http-client.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'weathertest';
  HttpClientService = inject(HttpClientService);
  cityName!: any;
  districtName!: any;
  weatherData!: any;
  locationData!: any;
  temData!: any;
  timeData!: any;
  infoData!: any;
  DateData!: any;
  showData!: any;
  ngOnInit(): void {
    this.HttpClientService.getApi
      ('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-40E1C0C0-EE78-493C-971C-01C4E95B2B6E')
      .subscribe((res: any) => {
        this.weatherData = res.records.Locations[0];
        console.log(this.weatherData);

      })
  }

  selectLocation(LocationData: any) {
    this.locationData = LocationData;
    this.temData = this.locationData.WeatherElement;
    this.infoData = this.locationData.WeatherElement;
    console.log(this.temData);

  }

  temselectLocation(ElementName: any) {
    this.temData = ElementName;
    console.log(this.temData);
  }

  showinfoData(data3: any) {
    this.DateData = data3;
    // console.log(this.DateData);
    // console.log(this.infoData);
    console.log(this.showData);

      for (let i = 0; i < this.infoData.length; i++) {
        for (let j = 0; j < this.infoData[i].Time.length; j++) {
        if (this.infoData[i].Time[j].DataTime == this.DateData) {
          this.showData = this.infoData[i].Time[j].ElementValue[0].Value.Temperature;
        // console.log(this.infoData[i].Time[j].DataTime);
        }
  }
}
  }
}
