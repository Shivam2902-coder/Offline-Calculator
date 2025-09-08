import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import {  ViewChild } from '@angular/core';
 import * as CryptoJS from 'crypto-js';
import { BehaviorSubject, Observable, throwError } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class LocalService {

  baseurl:any;
  key = CryptoJS.enc.Utf8.parse('5412364561234567');
  iv = CryptoJS.enc.Utf8.parse('5412364561234567');



constructor(private http:HttpClient ){

}
auth(){
  
}
    
private handleError(error: HttpErrorResponse) {
  if (error.error instanceof ErrorEvent) {
    console.error('An error occurred:', error.error.message);
  }
  else {
    console.error(`Backend returned code ${error.status}, body was: ${error.error}`);
  }
  return throwError('Something bad happened; please try again later.');
}

  encrypt(value: any) {
    var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(JSON.stringify(value)), this.key,
      {
        keySize: 128 / 8,
        iv: this.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

    return encrypted.toString();
  }

  decrypt(value: string | CryptoJS.lib.CipherParams) {
    var decrypted = CryptoJS.AES.decrypt(value, this.key, {
      keySize: 128 / 8,
      iv: this.iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return decrypted.toString(CryptoJS.enc.Utf8);
  }




        }
