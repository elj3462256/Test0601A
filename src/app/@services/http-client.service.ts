import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class HttpClientService {

HttpClient = inject(HttpClient);
  //constructor(private httpclient: HttpClient) { }

  //撈取資料的function，傳入url就可以撈取資料
  getApi(url: string){
    return this.HttpClient.get(url)
  }
  //刪除資料的function，傳入url就可以刪除資料
  deleteApi(url: string){
    return this.HttpClient.delete(url)
  }
  //新增資料的function，傳入url和要新增的資料就可以新增資料
  postApi(url: string, data: any){
    return this.HttpClient.post(url, data)
  }
  //修改資料的function，傳入url和要修改的資料就可以修改資料
  putApi(url: string, data: any){
    return this.HttpClient.put(url, data)}
  }
