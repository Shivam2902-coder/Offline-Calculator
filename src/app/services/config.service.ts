import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {

 // Prod URLs
 requestOTP='https://www.adityabirlacapital.com/healthinsurance/CalculatorApp/api/agent/requestotp' ;
 verifyOTP='https://www.adityabirlacapital.com/healthinsurance/CalculatorApp/api/agent/verifyotp';
getImages='https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/master/GetAppVersionMaster';
seller='https://happy.adityabirlacapital.com/SellerApp/offline/quote-generate';
// oneSeller='https://happy.adityabirlacapital.com/SellerApp/offline/quote-generate';
savequotes="";   // check this api and assign prod api

 //  UAT URls

 requestOTP_uat='https://mtpre.adityabirlahealth.com/healthinsurance/CalculatorApp_uat/api/agent/requestotp' ;
 verifyOTP_uat='https://mtpre.adityabirlahealth.com/healthinsurance/CalculatorApp_uat/api/agent/verifyotp';
seller_uat='https://selleruat.adityabirlahealth.com/UAT/offline/quote-generate';
// oneSeller_uat='https://selleruat.adityabirlahealth.com/UAT/offline/quote-generate'

}