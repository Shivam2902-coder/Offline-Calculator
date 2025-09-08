import { Component, EventEmitter, Input, Output } from '@angular/core';
import * as CryptoJS from 'crypto-js';

import { Router } from '@angular/router';
import { FormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { QuoteService } from 'src/app/services/activehealth/quote.service';
import { ComponentService } from 'src/app/services/component.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StateService } from 'src/app/services/state.service';
import { LocalService } from 'src/app/services/local.service';
import { Platform } from '@ionic/angular';
import { Browser } from '@capacitor/browser';
import { Market } from '@ionic-native/market/ngx';
// import { HTTP } from '@awesome-cordova-plugins/http/ngx';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { timeStamp } from 'console';


@Component({
  selector: 'app-quotes',
  templateUrl: 'quotes.page.html',
  styleUrls: ['quotes.page.scss']
})
export class QuotesComponent {

  quoteArray: any = [];
  showarraydefault: any = '';
  showarrayaftersearch: any = '';
  showarray: any = null;
  show: boolean = false;
  arraylength: number = 0;
  quotenumber: number = 0;

  syncobject: any = {
    'agentname': '',
    'agentid': '',

    'id': '',
    'name': '',
    'email': '',
    'pincode': '',

    'plan': '',
    'policytype': '',
    'tenure': '',
    'date': '',
    'memberstring': '',
    'sum': '',

    'premium': '',
    'gst': '',
    'finalpremium': ''

  }

  appVersion: any = '1.3.37';
  appId = 'com.adityabirla.onthego'

  data: any = 'Empty';
  data1: any = 'Empty';
  data2: any = "Empty";
  data3: any = "Empty";
  data4: any = 'Empty';
  data5: any = "Empty";

  onemonthlimit: boolean = false;
  ;
  data6: any;

  data7: any = "Empty";
  data8: any = "Empty";
  data9: any = 'Empty';
  data10: any = 'Empty';
  data11: any = 'Empty';

  key = CryptoJS.enc.Utf8.parse('5412364561234567');
  iv = CryptoJS.enc.Utf8.parse('5412364561234567');


  code: string = '';
  token: any = 'calcualtor token';
  userinfo: any;
  successful: boolean = false;
  showdelete: boolean = false;
showdeletebuttons:boolean=true;
showdeletediv:boolean=false;
  updateRequired: boolean = false;
  name: any = '';
  encrypted: any;

  currentpage = 1;
  totalpages = 2;
  p: any = 1;

  searchtext: any = '';
  onemontharray: any;
  onemonthquotesno: number = 0;
  sliderimgarr = [];

  platformarray = [];
  platformtype = '';


  @Input() id: string;
  @Input() maxSize: number;
  @Output() pageChange: EventEmitter<number>;
  @Output() pageBoundsCorrection: EventEmitter<number>;

  constructor(private router: Router, private market: Market, private platform: Platform, private localService: LocalService,
    private state: StateService, private componentService: ComponentService, private http: HttpClient,
    private quoteService: QuoteService) {
    this.getEvents();
    this.state.appversion = this.appVersion;
    if (localStorage.getItem('callback') !== 'true') {
       this.router.navigateByUrl('login')
    }
    this.componentService.isinfosaved.subscribe((change: boolean) => {
      if (change) {
        setTimeout(() => {
          if (localStorage.getItem('otplogin') !== 'true')
            this.setdetail();

        }, 500)
      }
    })

    this.componentService.isinfosaved2.subscribe((change: boolean) => {
      if (change) {
        setTimeout(() => {
          if (localStorage.getItem('otplogin') == 'true')
            this.setdetail2();

        }, 500)
      }
    })
    // 
    setTimeout(() => {
      if (localStorage.getItem('Infofetched') !== 'true') {

      }
    }, 5000)

    if (!(localStorage.getItem('infofetched') == 'true') && localStorage.getItem('staticlogin') !== 'true') {
      this.data1 = 'getcode method called';
      this.getcode();

    } else {
      // 
      // 
      if (localStorage.getItem('getvalue') !== null && localStorage.getItem('staticlogin') !== 'true') {
        var decrypted = this.decrypt(localStorage.getItem("getvalue"));
        var obj = JSON.parse(decrypted)
        this.data4 = JSON.parse(obj.ResponseData);
        this.name = this.data4?.unique_name1;
        this.state.agentname = this.data4?.unique_name1;
        this.state.agentmobile = this.data4?.mobile;
        this.state.agentid = this.data4?.sAMAccountName;
        this.componentService.isinfosaved.next(true);
      }
    }
    this.getquotes();
    this.platformarray = this.platform.platforms();
    this.platformtype = this.platformarray[0];
    // 
    // 
///
    localStorage.setItem('quoteid', 'Empty')
    this.componentService.isquoteschanged.subscribe((change: boolean) => {
      if (change) {
        this.getquotes();
      }
    })
    this.data = this.state.uri;
// 
    this.platform.backButton.subscribeWithPriority(9999, () => {
      navigator['app'].exitApp();
    })
    if (localStorage.getItem('staticlogin') == 'true') {
      this.setstaticlogin();
    }
    // this.syncquotes();
    
    this.componentService.quotecreated.subscribe((value) => {
      if (value) {
        this.getquotes()
        setTimeout(()=>{
          this.syncquotes()
        },300)
        
      }
    })
    // 
    if (localStorage.getItem('otplogin') !== 'true')
      this.setdetail();

    if (localStorage.getItem('otplogin') == 'true')

      this.setdetail2();

    if (localStorage.getItem('redirectuser') == 'true') {
      this.router.navigateByUrl('redirect');
    }

    // this.proceed()
  }




  setdetail() {


    if (localStorage.getItem('getvalue') !== null) {
      var decrypted = this.decrypt(localStorage.getItem("getvalue"));
      var obj = JSON.parse(decrypted)
      this.data4 = JSON.parse(obj.ResponseData);
      this.name = this.data4?.unique_name1;
      this.state.agentname = this.data4?.unique_name1;
      this.state.agentemail = this.data4?.unique_name;
      this.state.agentmobile = this.data4?.mobile;
      this.state.agentid = this.data4?.sAMAccountName;
    }
  }

  setdetail2() {


    if (localStorage.getItem('getvalue2') !== null) {
      var decrypted = this.decrypt(localStorage.getItem("getvalue2"));
      var obj = JSON.parse(decrypted)
      this.data4 = (obj);
      this.name = this.data4?.unique_name1;
      this.state.agentname = this.data4?.unique_name1;
      this.state.agentemail = this.data4?.unique_name;
      this.state.agentmobile = this.data4?.mobile;
      this.state.agentid = this.data4?.sAMAccountName;
    }
  }



  syncquotedata(data: any, headers: any): Observable<any> {
    console.log(data)
    return this.http.get<any>(
      `https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/agent/SaveQuote?_data=${data}`
    )

    // return this.http.get<any>(
    //   `https://mtpre.adityabirlahealth.com/healthinsurance/CalculatorApp_uat/api/agent/SaveQuote?_data=${data}`
    // )

  }

  async syncquotes() {
    let syncArray = [];

    let data = { "_data": localStorage.getItem('quotearray') };

    if (this.showarray !== null) {

      for (let i = 0; i < this.showarray.length; i++) {

        if (!this.showarray[i].sync) {

          

          if(this.showarray[i].plan=='UCO' || this.showarray[i].plan=='HFL' || this.showarray[i].plan=='PSB' ||  this.showarray[i].plan=='Axis'){


            this.syncobject.agentid = this.showarray[i].agentid;
            this.syncobject.agentname = this.showarray[i].agentname;
            this.syncobject.id = this.showarray[i].id;
            this.syncobject.name = this.showarray[i].name;
            if (this.showarray[i].email !== '') {
              this.syncobject.email = this.showarray[i].email;
            } else {
              this.syncobject.email = 'Empty'
            }
            this.syncobject.pincode = this.showarray[i].pincode;
            this.syncobject.plan = this.showarray[i].plan;
            this.syncobject.policytype = 'Empty';
            this.syncobject.tenure = this.showarray[i].tenure;
            this.syncobject.date = this.showarray[i].date;
  
            this.syncobject.sum = this.showarray[i].sum;
  
            this.syncobject.memberstring = 'Empty';
            this.syncobject.premium = (this.showarray[i].premium);
            this.syncobject.gst = (this.showarray[i].gst);
            this.syncobject.finalpremium = (this.showarray[i].finalpremium);
  
          }else{

          this.syncobject.agentid = this.showarray[i].agentid;
          this.syncobject.agentname = this.showarray[i].agentname;
          this.syncobject.id = this.showarray[i].id;
          this.syncobject.name = this.showarray[i].name;
          if (this.showarray[i].email !== '') {
            this.syncobject.email = this.showarray[i].email;
          } else {
            this.syncobject.email = 'Empty'
          }
          this.syncobject.pincode = this.showarray[i].pincode;
          this.syncobject.plan = this.showarray[i].plan;
          this.syncobject.policytype = this.showarray[i].policytype;
          this.syncobject.tenure = this.showarray[i].tenure;
          this.syncobject.date = this.showarray[i].date;

          if (this.showarray[i].policytype !== 'Multi Individual') {
            this.syncobject.sum = this.showarray[i].sum;
          }
          else {
            this.syncobject.sum = 'Empty';

          }
          let coverarry = [];
          for (let i = 0; i < this.showarray[i].covers.length; i++) {
            let obj = {
              name: '',
              premium: ''
            }
            obj.name = this.showarray[i].covers[i].name;
            obj.premium = this.showarray[i].covers[i].premium;
            coverarry[i] = obj;
          }
          // this.syncobject.covers=coverarry;

          this.syncobject.memberstring = this.showarray[i].memberstring;
          this.syncobject.premium = this.showarray[i].premium;
          this.syncobject.gst = this.showarray[i].gst;
          this.syncobject.finalpremium = this.showarray[i].finalpremium;

        }

          if (this.quotenumber >= 1) {
            var myHeaders = new Headers();
            myHeaders.append('Content-Type', 'application/json');

            await this.syncquotedata(this.encrypt(this.syncobject), myHeaders).subscribe((res: any) => {
              

              let resp = JSON.parse(this.decrypt(res._resp))
              if (resp.ResponseCode == 1) {
                this.showarray[i].sync = true;
              }
            })

          }
        }

        if (i == (this.showarray.length - 1)) {
          setTimeout(() => {
            this.showarray = this.showarray.reverse();
            localStorage.setItem('quotearray', this.encrypt(this.showarray));
            this.showarray = this.showarray.reverse();
          }, 300)

        }
      }
    }
  }


  setstaticlogin() {

    var decrypted = this.decrypt(localStorage.getItem("getvalue"));
    var obj = JSON.parse(decrypted)
    this.data4 = JSON.parse(obj.ResponseData);
    this.name = this.data4?.unique_name1;
    this.state.agentmobile = this.data4?.mobile;
    this.state.agentid = this.data4?.sAMAccountName;
    if (this.name !== undefined) {
      localStorage.setItem('infofetched', 'true')
    }
    this.componentService.isinfosaved.next(true);
    this.state.agentname = this.data4?.unique_name1;
    this.componentService.sellerinfo.next(this.data4);

    if (localStorage.getItem('refresh') !== 'done') {
      localStorage.setItem('refresh', 'done');
      location.reload()
    }

  }

  getimages(headers: any): Observable<any> {
    return this.http.get<any>(
      'https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/master/GetAppVersionMaster', { headers }
    )
    // const headers2 = { 'Content-Type':'application/json'}


  }

  redirect(Url: any) {
    if (Url.length > 10) {
      Browser.open({ url: Url });
    }

  }

  getEvents() {

    const headers = { 'x-ob-authorization': 'QmFzaWMgQnV5UmVuZXdfUmV2YW1wXzIuMA==', 'x-ob-bypass': '1' }
    //  const headers = { 'Content-Type':'application/json'}

    this.getimages(headers).subscribe((res: any) => {
      var resp = res._resp;

      localStorage.setItem('images', resp);
      var decrypted = this.decrypt(localStorage.getItem("images"));
      var obj = JSON.parse(decrypted)
      this.sliderimgarr = obj.ResponseData.Result[0].carousels
      if(this.platformtype=='iphone'){
        if (this.appVersion !== obj.ResponseData.Result[0].Appversionios) {
          let Url = 'http://itunes.apple.com/WebObjects/MZStore.woa/wa/viewSoftware?id=300136119&mt=8'
          Browser.open({ url: Url })
        }

      }else{
        if (this.appVersion !== obj.ResponseData.Result[0].Appversion) {
         let Url= 'https://play.google.com/store/apps/details?id=com.adityabirla.onthego'

           Browser.open({ url: Url })

        }
      }
    })
    // 
  }

  handleInput(event: any) {
    const query = event.target.value.toLowerCase();
    this.showarray = this.showarraydefault.filter((d) => d.name.toLowerCase().indexOf(query) > -1);

  }

  pageChanged(event: any) {
    this.currentpage = event;
  }

  getValue(code: any, headers: any): Observable<any> {
    return this.http.get<any>(

      `https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/agent/CheckAgent?_data=${code}`
    )

  }

  getcode() {
    this.data = localStorage.getItem('uri');
    this.data2 = this.data;
    const searchParams = new URLSearchParams(this.data);
    let str = searchParams.get('code');

    this.data2 = str;

    if (str !== null) {
      let arr = str.split('#');
      this.code = arr[0];
    }
    // let str2 = { "code": this.code }
    // this.encrypted = this.encrypt(str2)

    this.data3 = this.code;

    setTimeout(() => {
      if (localStorage.getItem('otplogin') !== 'true') {
        this.proceed();

      }
    }, 300)
  }

  // 

  async proceed() {

    let code = this.code;
    //  code='DsXDzBRcTHUpNGkkf96_c1G0rpKtSd5KoVagze_J5jM1';
    //  code='L2FPWGssgxf6S-B68Nh01MgKhdTuWtZOhZIZ4heaV2c1';
    // 
    var myHeaders = new Headers();

    myHeaders.append('Content-Type', 'application/json');

    this.getValue(code, myHeaders).subscribe(
      (res) => {
        var resp = res._resp;
        // var resp = 'QDO0fOS2JQEpLDCaL3DDBT34xR7/C0ef2i/CIqaOzE2LJwrnCCO/IzPewY7douP7/SlLwJeZWwOIxtnfpIL1vD7e40llJMExQJI8SUM6rr38adBuy8VYQ9k0AI+M9zQAUExu3+Ji2y5kvfiDuJbYOmBm/M1LSAy9/tiJ4RI1YVH8+WJcBzEdxPn0z9SUxJeT7BDL6b4MVbXC+LfNmxEBFYhPtlUa+WbAev6ONrfvkavRvP67mPvvjKl+yqqKs5O+1QAWJF3ynRvIK7C7LW07MukiGp8FrASmbqm1v0kMaHVkrSJqAcvJ9sfdRnuzdi6sqkpZ5lIxpoK7x/5g6wkv1+Ll9ZrWVSGUFQkw4KPm6+ds/QdW6w/MoBed+YuOt5LHnyBvt58+XlG6bkD9Xbpt736/NSbe8xNRZxL//jKgnf9GuU/AaJawUYnTaB9NWg2SBM+d4uGnAQvcUY/0H/7Qi6xK0cB1gWSvteoWi59qw2uajTcnKoMqO/N5rZahmwei261BQKLYL07sFXAG1QYlFffLUTqLMmtxYt4JN3WASVEDA+SmKUsGT97THVIvVM/C'

        this.data4 = resp;
        localStorage.setItem('getvalue', resp);
        var decrypted = this.decrypt(localStorage.getItem("getvalue"));
        var obj = JSON.parse(decrypted)
        this.data4 = JSON.parse(obj.ResponseData);



        if (true) {
          this.name = this.data4?.unique_name1;
        }
        this.state.agentmobile = this.data4?.mobile;
        this.data5 = this.data4?.unique_name;
        Browser.close();
        if (this.name !== undefined) {
          localStorage.setItem('infofetched', 'true')
        }
        this.componentService.isinfosaved.next(true);
        this.state.agentname = this.data4?.unique_name1;
        this.state.agentid = this.data4?.sAMAccountName;
        this.componentService.sellerinfo.next(this.data4);

        if (localStorage.getItem('refresh') !== 'done') {
          localStorage.setItem('refresh', 'done');
          location.reload()
        }
      },
      (err) => {
        
        this.data6 = err;
      }
    );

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
  decrypttoobj(value: string | CryptoJS.lib.CipherParams) {
    var decrypted = CryptoJS.AES.decrypt(value, this.key, {
      keySize: 128 / 8,
      iv: this.iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return decrypted;
  }


  showQuote(quoteid: any,quote) {

    this.componentService.generatecanvas.next(true)
    localStorage.setItem('quoteid', quoteid);
    
    this.componentService.quoteselectedchanged.next(true);

    if(quote.plan=='UCO'){
      this.router.navigateByUrl('uco');

    }else if(quote.plan=='PSB'){
      this.router.navigateByUrl('psb');

    }
    else if(quote.plan=='HFL'){
      this.router.navigateByUrl('hfl');

    }
    
    else{
      this.router.navigateByUrl('tabs/tab1/successful');
    }


  }

  getquotes() {
    let arr = localStorage.getItem('quotearray')

    if (arr !== null && arr !== 'null') {
      this.quoteArray = JSON.parse(this.localService.decrypt(localStorage.getItem('quotearray')));
      this.quotenumber = this.quoteArray.length;

      if (this.quotenumber >= 2) {
        this.showarray = this.quoteArray.reverse();
        this.showarraydefault = this.showarray;
      }
      else {
        this.showarray = this.quoteArray;
      }
    }
    if (this.quotenumber == 0) {
      this.show = true;
      this.showdeletediv=false;
    }
    else {
      this.show = false;
      this.showdeletediv=true;
        }
  }

  deleteall() {
    this.quoteArray = null;
    this.showarray = null;
    this.quotenumber = 0;
    this.show = true;
    localStorage.setItem('quotearray', null);
    this.showdeletediv=false;
  }

  delete(i: any) {
    
    this.quoteArray = this.quoteArray.filter(function (q: any) {
      console.log(q.id)
      return q.id !== i;
    })
    this.quoteArray.reverse();
    this.showarraydefault = this.quoteArray;
    this.quotenumber = this.quoteArray.length;
    if (this.quotenumber == 0) {
      this.show = true;
    }
    localStorage.setItem('quotearray', this.localService.encrypt(this.quoteArray));
    this.getquotes();
    this.showdeletediv=false;
    window.location.reload();
  }
  // 
  menu() {
    this.router.navigateByUrl('tabs/tab3')
  }

  checkOneMonthLimit() {
    if (this.showarray !== null) {
      this.onemontharray = this.showarray.filter
        (
          (d) =>
            (Date.now() - d.id) < 2592000000);
      this.onemonthquotesno = this.onemontharray.length;
    }
    var now = new Date();
    var daysinmonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    let limit = 1000;
    if (daysinmonth == 31) limit = 1034;
    if (daysinmonth == 30) limit = 1001;
    if (daysinmonth == 28) limit = 9033;
    if (daysinmonth == 29) limit = 9077;

    if (this.onemonthquotesno < limit) {
      this.onemonthlimit = false
    } else {
      this.onemonthlimit = true;
    }
  }
  create() {
    this.state.customer.firstname = '';
    this.state.customer.middlename = '';
    this.state.customer.lastname = '';
    this.state.customer.mobile = '';
    this.state.customer.pincode = '';
    this.state.customer.email = '';


    this.componentService.clearform.next(true);

    this.checkOneMonthLimit();
    localStorage.setItem('isport', 'false');

    if (!this.onemonthlimit) {

      this.router.navigateByUrl('tabs/tab1/members');
    }
    else {
      // this.onemonthlimit=true;
    }
  }

}
