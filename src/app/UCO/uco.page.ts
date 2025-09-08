import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalService } from '../services/local.service';
import { QuoteService } from '../services/activehealth/quote.service';
import { StateService } from '../services/state.service';
import { ComponentService } from '../services/component.service';
const html2canvas = require('html2canvas');
import { SocialSharing } from '@ionic-native/social-sharing';
const pdfMake = require('pdfmake/build/pdfmake.js');
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'app-uco',
  templateUrl: 'uco.page.html',
  styleUrls: ['uco.page.scss']
})
export class UcoComponent {

  loading: boolean = false;
  formcal: any;

  premium: any = '0.00';
  gst: any = '0.00';
  totalPremium: any = '0.00';

  pdfpremium:any;
  pdfgst:any;
  pdftotalpremium:any;

  citrue: boolean = true;
  showci: boolean = false;
  showcovers: boolean = false;
  pdf: boolean = false;



  ghivalue: any;
  emivalue: any;
  pavalue: any;
  civalue: any;
  ahvalue: any;
  sum:any;

  quote: any;
  quotearray: any[]=[];

  quoteobject: any;

isloading:boolean=false;
imagefile:any;

ageGroupSpan:any;
ageError:boolean=false;

  constructor(private formBuilder: FormBuilder,private quoteService:QuoteService, private componentService:ComponentService, private state: StateService, private router: Router, private localService: LocalService, private quoteservice: QuoteService) {

    this.formcal = this.formBuilder.group({
      age:new FormControl(""),
      ageGroup: new FormControl(['']),
      loanAmount: new FormControl(''),
      tenure: new FormControl(['', ]),
      pASI: new FormControl(""),
      criticalIllness: new FormControl(false),
      cISI: new FormControl(""),
      aHSI: new FormControl("200000"),

    });

    this.componentService.quoteselectedchanged.subscribe((change: boolean) => {
      if (change) {
        this.pdf=true;
        // this.setquote();
        // this.next();

        this.isloading=true;
        
        setTimeout(()=>{
          this.canvas2()
        },1000)
       
        setTimeout(()=>{
          this.isloading=false;
          },2000)
            
        this.setpdfquote();
      }
    })
  }

  back() {
    this.router.navigateByUrl('tabs/tab1/products')
  }

  getFormControl(controlName: string): FormControl {
    return <FormControl>this.formcal.get(controlName);
  }

  setAge(){
    var dob = this.formcal.value.age;
    var year = Number(dob.substr(0, 4));
    var month = Number(dob.substr(4, 2)) - 1;
    var day = Number(dob.substr(6, 2));
    var today = new Date();
    var age = today.getFullYear() - year;
    if (today.getMonth() < month || (today.getMonth() == month && today.getDate() < day)) {
      age--;
    }
    
if(age<=60 && age>55) { this.ageGroupSpan='56-60'; this.formcal.get('ageGroup').setValue(8) }
if(age<=55 && age>50) { this.ageGroupSpan='51-55'; this.formcal.get('ageGroup').setValue(7)   }
if(age<=50 && age>45) { this.ageGroupSpan='46-50';this.formcal.get('ageGroup').setValue(6)  }
if(age<=45 && age>40) { this.ageGroupSpan='41-45';this.formcal.get('ageGroup').setValue(5)  }
if(age<=40 && age>35) { this.ageGroupSpan='36-40';this.formcal.get('ageGroup').setValue(4)  }
if(age<=35 && age>30){ this.ageGroupSpan='31-35'; this.formcal.get('ageGroup').setValue(3)  }
if(age<=30 && age>25){ this.ageGroupSpan='26-30'; this.formcal.get('ageGroup').setValue(2)  }
if(age<=25 && age>17) { this.ageGroupSpan='18-25'; this.formcal.get('ageGroup').setValue(1) }
if(age<18 || age>60){

  this.ageError=true;
  setTimeout(()=>{
this.ageError=false;
  },5000)
}
  }

  check() {
    // this.formcal.value.criticalIllness=!this.formcal.value.criticalIllness;

    if (this.formcal.value.criticalIllness) {
      this.formcal.get('criticalIllness').setValue(false);
    } else {
      this.formcal.get('criticalIllness').setValue(true);
    }

  }

  set() {
    let sum = this.formcal.get('loanAmount').value;

    if (sum < 30000000) {
      this.formcal.get('pASI').setValue(sum);
      this.formcal.get('cISI').setValue(sum)
    } else {
      this.formcal.get('pASI').setValue(30000000);
      this.formcal.get('cISI').setValue(30000000)

    }
  }

  getPremium() {

    if (this.formcal.value.loanAmount > 30000000) {
      this.formcal.get('loanAmount').setValue(30000000);
    }

    //  let formatted=this.formcal.value.loanAmount.toLocaleString();
    //  
    //  this.formcal.get('loanAmount').setValue(formatted)

    if (this.formcal.value.loanAmount <= 500000) {
      this.formcal.get('aHSI').setValue('100000')
    } else {
      this.formcal.get('aHSI').setValue('200000')

    }


    if (this.formcal.value.ageGroup == 8 || this.formcal.value.loanAmount > 20000000) {
      this.citrue = false;
    } else {
      this.citrue = true;
    }

    this.premium = 0;
    this.gst = 0;
    this.totalPremium = 0;

    let value = 0;
    let pAFactor = 0;
    let si = this.formcal.value.loanAmount;
    let age = this.formcal.value.ageGroup;

    let ci = 0;
    let cISI = this.formcal.value.cISI;

    let cIFactor = si / 100000;
    
    let aH = 0;


    if (this.formcal.value.tenure == 1) {

      this.ghivalue = 430;
      this.emivalue = 405;

      value = 835; pAFactor = 0.000472;
      if (this.formcal.value.aHSI == '100000') {
        aH = 199;
      } else {
        aH = 398;
      }

      if (this.formcal.value.criticalIllness) {
        switch (age) {
          case 1: ci = 74; break;
          case 2: ci = 94; break;
          case 3: ci = 126; break;
          case 4: ci = 243; break;
          case 5: ci = 357; break;
          case 6: ci = 705; break;
          case 7: ci = 1048; break;
          case 8: ci = 1372; break;
        }

      }
      ;
    }

    if (this.formcal.value.tenure == 2) {

      this.ghivalue = 838.50;
      this.emivalue = 789.750;

      value = 1628.25; pAFactor = 0.0009204;

      if (this.formcal.value.aHSI == '100000') {
        aH = 388.05;
      } else {
        aH = 776.1;
      }

      if (this.formcal.value.criticalIllness) {
        switch (age) {
          case 1: ci = 131; break;
          case 2: ci = 186; break;
          case 3: ci = 243; break;
          case 4: ci = 473; break;
          case 5: ci = 741; break;
          case 6: ci = 1351; break;
          case 7: ci = 2079; break;
          case 8: ci = 2847; break;
        }

      }
      ;


    }

    if (this.formcal.value.tenure == 3) {

      this.ghivalue = 1225.50;
      this.emivalue = 1154.25;

      value = 2379; pAFactor = 0.0013452;

      if (this.formcal.value.aHSI == '100000') {
        aH = 567.15;
      } else {
        aH = 1134.3;
      }

      if (this.formcal.value.criticalIllness) {
        switch (age) {
          case 1: ci = 193; break;
          case 2: ci = 279; break;
          case 3: ci = 386; break;
          case 4: ci = 739; break;
          case 5: ci = 1095; break;
          case 6: ci = 2019; break;
          case 7: ci = 3087; break;
          case 8: ci = 4397; break;
        }

      }
      ;


    }

    if (this.formcal.value.tenure == 4) {

      this.ghivalue = 1591;
      this.emivalue = 1498.50;

      value = 3089.5; pAFactor = 0.0017464;

      if (this.formcal.value.aHSI == '100000') {
        aH = 736.3;
      } else {
        aH = 1472.6;
      }

      if (this.formcal.value.criticalIllness) {
        switch (age) {
          case 1: ci = 253; break;
          case 2: ci = 333; break;
          case 3: ci = 540; break;
          case 4: ci = 937; break;
          case 5: ci = 1480; break;
          case 6: ci = 2732; break;
          case 7: ci = 4071; break;
          case 8: ci = 5996; break;
        }

      }
      ;


    }

    if (this.formcal.value.tenure == 5) {

      this.ghivalue = 1935;
      this.emivalue = 1822.5;

      value = 3757.5; pAFactor = 0.002124;

      if (this.formcal.value.aHSI == '100000') {
        aH = 895.5;
      } else {
        aH = 1791;
      }


      if (this.formcal.value.criticalIllness) {
        switch (age) {
          case 1: ci = 310; break;
          case 2: ci = 415; break;
          case 3: ci = 673; break;
          case 4: ci = 1174; break;
          case 5: ci = 1878; break;
          case 6: ci = 3457; break;
          case 7: ci = 5027; break;
          case 8: ci = 7625; break;
        }

      }


    };

    

    // add PA
    value = value + si * pAFactor * 1;
    

    this.pavalue = (si * pAFactor * 1).toFixed(2);

    // add ci

    this.civalue = 0;

    if (this.citrue) {
      value = value + ci * 1 * cIFactor;
      

      this.civalue = ci * 1 * cIFactor;
    }



    // add ah
    value = value + aH * 1;
    

    this.ahvalue = aH;

    this.premium = value.toFixed(0);

    this.pdfpremium=value.toFixed(0);  //

    this.gst = 0.18 * this.premium;
    this.totalPremium = this.premium * 1.18;

    this.pdfgst=this.gst.toFixed(0);  //
    this.pdftotalpremium=this.totalPremium.toFixed(0); //

    this.gst = this.gst.toFixed(0);
    this.totalPremium = this.totalPremium.toFixed(0);


    if(this.ageError || this.formcal.value.ageGroup==''){
      this.premium=0;
      this.gst=0;
      this.totalPremium=0;
      return;
    }
    
    this.setquote()
  }

setpdfquote(){
  if (localStorage.getItem('quoteid') == 'Empty') {
    this.quote = this.quoteService.quoteObject;
  
  }
  else {
    
     // when redirected from dashboard

    let id = localStorage.getItem('quoteid');

    let arr = JSON.parse(this.localService.decrypt(localStorage.getItem('quotearray')));
    

    if (arr !== null) {
      this.quote = arr.filter((x: any) => {
        return x.id == id;
      })
    }

    this.quote = this.quote[0];
    
  }
}

  setquote(){
    this.quoteobject = this.quoteservice.quoteObject;
    this.quoteobject.agentname=this.state.agentname;
    this.quoteobject.agentid=this.state.agentid;
    this.quoteobject.name = this.state.customer.firstname + ' ' + this.state.customer.lastname;
    this.quoteobject.mobile = this.state.customer.mobile;
    this.quoteobject.email = this.state.customer.email;
    this.quoteobject.date = localStorage.getItem('date');
    this.quoteobject.id = localStorage.getItem('quoteid');
    this.quoteobject.pincode=localStorage.getItem('pincode');
    this.quoteobject.tenure=this.formcal.value.tenure+' year';

    this.quoteobject.plan = 'UCO';
    this.quoteobject.ghivalue = this.ghivalue;
    this.quoteobject.emivalue = this.emivalue;
    this.quoteobject.pavalue = this.pavalue;
    this.quoteobject.civalue = this.civalue;
    this.quoteobject.ahvalue = this.ahvalue;
    this.quoteobject.sum=this.formcal.value.loanAmount;

    this.quoteobject.premium=this.pdfpremium;
    this.quoteobject.gst=this.pdfgst;
    this.quoteobject.finalpremium=this.pdftotalpremium;


    
    this.quote=this.quoteobject;

  }

  next() {

  this.isloading=true;

setTimeout(()=>{
  this.canvas2(); 
},1000)

setTimeout(()=>{
this.isloading=false;
},2000)
  

    let p: any = '';
    let array: any = localStorage.getItem('quotearray');
    if (array !== 'null' && array !== null) {
      p = array;
      p = JSON.parse(this.localService.decrypt(p));
    }

    let length: any = null;
    if (p !== null && p !== '') {
      this.quotearray = p;
      length = this.quotearray.length;
    }

    let l: any = 0;
    if (length !== null) {
      l = length;
      
    }

    if (this.quotearray !== null && this.quotearray.length !== 0) {
      this.quotearray[l] = this.quoteobject;

    } else {
      this.quotearray[0] = this.quoteobject;
    }

    this.quoteservice.quoteArray = this.quotearray;
    localStorage.setItem('quotearray', this.localService.encrypt(this.quotearray));
    localStorage.setItem('quoteid', 'Empty');

  }

  async canvas2() {

    // this.loading=true;

    const captureElement = document.getElementById("PrintInvoice");
    html2canvas(captureElement, {
      scale: 1,
      useCORS: false,
      imageTimeout: 20000
    }).then(async (canvas: any) => {

      const imageData = canvas.toDataURL("application/pdf");
      this.imagefile = imageData;
      
     
    }
    );
    setTimeout(() => {
      this.isloading = false;
    }, 3000)
  }

  share() {
  
    if (!this.isloading) {
      SocialSharing.share(this.quote.plan + ' Invoice', '', this.imagefile, '').then(() => {
        this.loading = false;
      }).catch((error: any) => {
        console.log(error)

      });

    }

  }


  home(){
    this.componentService.isquoteschanged.next(true);

    this.router.navigateByUrl('tabs/tab1/quotes');
    this.componentService.quotecreated.next(true)
  }

}
