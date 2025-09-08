import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ModelService {

  modelArrayMIOneVip: any = [

    {
      'name': '',
      'id': '0',
      'member': 'Self',
      'iskid': false,
      'floater': 'Self',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'gender': 'Male',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,


      'premium': ''
      , 'dieseasepremium': ''
      , 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91

      ,'GE':false
      ,'GEfactor':1


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0

      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false
      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0
      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''

      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1


      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false



      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Spouse',
      'floater': 'Spouse',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '1',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,
      'premium': ''
      , 'dieseasepremium': '',
      'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Daughter 1',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
            'maxchronicloading': 0,

      'id': '2',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }, {
      'name': '',
      'member': 'Daughter 2',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '3',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0
      , 'chronic': null

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Daughter 3',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '4',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'member': 'Daughter 4',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '5',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }
    ,
    {
      'name': '',
      'member': 'Son 1',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '6',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Son 2',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '7',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'member': 'Son 3',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '8',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'member': 'Son 4',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '9',
      'age': 'Age',
      
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null,

      'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },


    {
      'name': '',
      'iskid': false,
      'member': 'Father',
      'floater': 'Father',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '10',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0



    },
    {
      'name': '',
      'member': 'Mother',
      'iskid': false,
      'floater': 'Mother',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '11',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Brother',
      'iskid': false,
      'floater': 'brother',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '12',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0

    },
    {
      'name': '',
      'member': 'Sister',
      'iskid': false,
      'floater': 'sister',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '13',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Father-in-law',
      'iskid': false,
      'floater': 'Father-in-law',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '14',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Mother-in-law',
      'floater': 'Mother-in-law',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '15',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false,
      'dieseasecounter': 0

    }
    ,

    {
      'name': '',
      'member': 'Grandfather',
      'iskid': false,
      'floater': 'grandfather',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '16',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Grandmother',
      'iskid': false,
      'floater': 'sister',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '17',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Son-in-law',
      'iskid': false,
      'floater': 'son-in-law',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '18',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Daughter-in-law',
      'iskid': false,
      'floater': 'daughter-in-law',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '19',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Nephew',
      'iskid': false,
      'floater': 'nephew',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '20',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Niece',
      'iskid': false,
      'floater': 'niece',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '21',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Brother-in-law',
      'iskid': false,
      'floater': 'brother-in-law',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '22',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Sister-in-law',
      'iskid': false,
      'floater': 'sister-in-law',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '23',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Grandson',
      'iskid': false,
      'floater': 'grandson',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '24',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Granddaughter',
      'iskid': false,
      'floater': 'granddaughter',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'coverArrary':'',
      'maxchronicloading': 0,

      'id': '25',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.20
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },






  ]
  
  modelArrayFloaterOneVip: any = [

    {
      'name': '',
      'id': '0',
      'member': 'Adult 1',
      'iskid': false,
      'floater': 'Self',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0


      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'gender': 'Male',
      'age': 'Age',
      
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'premium': ''
      , 'dieseasepremium': ''
      , 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0

      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false
      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0
      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''

      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1


      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false



      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Adult 2',
      'floater': 'Spouse',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '1',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,
      'premium': ''
      , 'dieseasepremium': '',
      'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Kid 1',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '2',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }, {
      'name': '',
      'member': 'Kid 2',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '3',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0
      , 'chronic': null

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Kid 3',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'roomfactor': 1,
      'maxchronicloading': 0,
      'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '4',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'member': 'kid 4',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'coverArray':'',
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '5',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 1.2
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': null


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }
  ]

  modelArrayMIOne: any = [

    {
      'name': '',
      'room':'Base SI',
      'id': '0',
      'member': 'Self',
      'iskid': false,
      'floater': 'Self',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'gender': 'Male',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,


      'premium': ''
      , 'dieseasepremium': ''
      , 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0

      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false
      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0
      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''

      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1


      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false



      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Spouse',
      'floater': 'Spouse',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '1',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,
      'premium': ''
      , 'dieseasepremium': '',
      'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Daughter 1',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '2',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }, {
      'name': '',
      'room':'Base SI',
      'member': 'Daughter 2',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '3',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0
      , 'chronic': 'NULL'

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Daughter 3',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '4',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Daughter 4',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '5',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }
    ,
    {
      'name': '',
      'room':'Base SI',
      'member': 'Son 1',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '6',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Son 2',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '7',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Son 3',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '8',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Son 4',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '9',
      'age': 'Age',
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL',

      'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },


    {
      'name': '',
      'room':'Base SI',
      'iskid': false,
      'member': 'Father',
      'floater': 'Father',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '10',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0



    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Mother',
      'iskid': false,
      'floater': 'Mother',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '11',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Brother',
      'iskid': false,
      'floater': 'brother',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '12',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0

    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Sister',
      'iskid': false,
      'floater': 'sister',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '13',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Father-in-law',
      'iskid': false,
      'floater': 'Spouse',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '14',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Mother-in-law',
      'floater': 'Motherinlaw',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '15',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false,
      'dieseasecounter': 0

    }
    ,

    {
      'name': '',
      'room':'Base SI',
      'member': 'Grandfather',
      'iskid': false,
      'floater': 'grandfather',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '16',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Grandmother',
      'iskid': false,
      'floater': 'sister',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '17',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Son-in-law',
      'iskid': false,
      'floater': 'soninlaw',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '18',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Daughter-in-law',
      'iskid': false,
      'floater': 'daughterinlaw',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '19',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Nephew',
      'iskid': false,
      'floater': 'nephew',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '20',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Niece',
      'iskid': false,
      'floater': 'niece',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '21',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Brother-in-law',
      'iskid': false,
      'floater': 'brotherinlaw',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '22',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'member': 'Sister-in-law',
      'iskid': false,
      'floater': 'sisterinlaw',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '23',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Grandson',
      'iskid': false,
      'floater': 'grandson',
      'gender': 'Male',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '24',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },
    {
      'name': '',
      'room':'Base SI',
      'member': 'Granddaughter',
      'iskid': false,
      'floater': 'granddaughter',
      'gender': 'Female',
      'sum': 'SI_5000000',
      'sumtoshow': 5000000,
      'suminlakhs': '50 Lakhs',
      'maxchronicloading': 0,

      'id': '25',
      'age': 'Age',
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      ,
      'premium': ''
      , 'dieseasepremium': '', 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false


      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599,
      'dieseasecounter': 0


    },






  ]

  modelArrayFloaterOne: any = [

    {
      'name': '',
      'id': '0',
      'member': 'Adult 1',
      'iskid': false,
      'floater': 'Self',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0


      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'gender': 'Male',
      'age': 0,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'premium': ''
      , 'dieseasepremium': ''
      , 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0

      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false
      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0


      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0
      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''

      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1


      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false



      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Adult 2',
      'floater': 'Spouse',
      'iskid': false,
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '1',
      'age': 0,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,
      'premium': ''
      , 'dieseasepremium': '',
      'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Kid 1',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '2',
      'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0,
      'wieghtbase': 0,

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }, {
      'name': '',
      'member': 'Kid 2',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '3',
      'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0
      , 'chronic': 'NULL'

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599


    },
    {
      'name': '',
      'member': 'Kid 3',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'roomfactor': 1,
      'maxchronicloading': 0,
      'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '4',
      'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    },
    {
      'name': '',
      'member': 'kid 4',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'SI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs'
      , 'maxchronicloading': 0
      , 'roomfactor': 1
      , 'roomtypestring': 'Base SI'
      , 'ppn': false,


      'id': '5',
      'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pre_exsisting': "NULL",

      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'perclaimdeductable': false
      , 'perclaimSI': 15000
      , 'perclaimfactor': 0.91


      , 'chroniccare': false
      , 'chroniccarefactor': 0.95
      , 'ccpremium': 0
      , 'specificdiesease': false
      , 'specificdieseasefactor': 1

      , 'pedwaiting': false
      , 'pedwaitingfactor': 1.09
      , 'pedSI': '3to2'
      , 'cancerbooster': false

      , 'compassionatevisit': false

      , 'annualscreening': false
      , 'secondmedical': false
      , 'chronicmanagement': false
      , 'cMPremium': 0

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pAPremium': 0
      , 'pASIInLakhs': '10 Lakhs'

      , 'riskfactor': 1
      ,
      'ASTHMA': false,
      'HYPTN': false,
      'HYPRLIP': false,
      'DIABT': false,
      'PTCA': false,
      'COPD': false,
      'HBMI': false
      , 'dieseasecounter': 0


      , 'chronic': 'NULL'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': 'SI_2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      ,'cancerfactor':1
      , 'durablequipment': false
      , 'dEPremium': ''
      , 'defactor': 1
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0
      , 'opdaddon': false

      , 'oaOption': 1
      , 'oaPremium': 599



    }
  ]
  
  modelArrayHealth: any = [
    {
      'name': '',
      'id': '0',
      'member': 'Self',
      'iskid': false,
      'floater': 'Self',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,

      'gender': 'Male',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0

      , 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''

      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'
      , 'pAPremium': 0
      , 'earningMember': "No"

        ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false



      , 'riskfactor': 1
      , 'chronic': 'NCHR'

      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0
      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''

      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'


      , 'futuresecure': false
      , 'fCPremium': 0

      

      , 'cancerhospitalization': false
      , 'cHPremium': 0

      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Spouse',
      'floater': 'Spouse',
      'iskid': false,
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '1',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0,
      'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Daughter 1',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '2',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    }, {
      'name': '',
      'member': 'Daughter 2',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '3',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Daughter 3',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '4',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    },
    {
      'name': '',
      'member': 'Daughter 4',
      'floater': 'Female',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '5',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    }
    ,
    {
      'name': '',
      'member': 'Son 1',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '6',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Son 2',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '7',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    },
    {
      'name': '',
      'member': 'Son 3',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '8',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    },
    {
      'name': '',
      'member': 'Son 4',
      'floater': 'Male',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '9',
       'age': 0,
      'masterselected': false,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0',
      'iskid': true,
      'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '500000'
      , 'pASIInLakhs': '5 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0


    },

    {
      'name': '',
      'member': 'Father',
      'iskid': false,
      'floater': 'Father',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '10',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Mother',
      'iskid': false,
      'floater': 'Mother',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '11',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Brother',
      'iskid': false,
      'floater': 'brother',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '12',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Sister',
      'iskid': false,
      'floater': 'sister',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '13',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },

    {
      'name': '',
      'member': 'Father-in-law',
      'iskid': false,
      'floater': 'fatherinlaw',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '14',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/father.png'
      , 'ageerror': false


      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Mother-in-law',
      'floater': 'Motherinlaw',
      'iskid': false,
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '15',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/mother.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false

    }
,

{
  'name': '',
  'member': 'Grandfather',
  'iskid': false,
  'floater': 'grandfather',
  'gender': 'Male',
  'sum': 'sI_1000000',
  'sumtoshow': 1000000,
  'suminlakhs': '10 Lakhs',
        'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,


  'id': '16',
   'age': 0,
  'selected': false,
  'preselected': false,

  'pE002': '0',
  'pE003': '0',
  'pE009': '0',
  'pE010': '0'
  , 'premium': ''
  , 'dieseasepremium': ''
  , 'dieseasecounter': 0, 'premium2': ''
  , 'img': 'assets/images/father.png'
  , 'ageerror': false


  , 'abhiprotect': false
  , 'abhiPremium': ''
  , 'personalaccident': false
  , 'pASI': '1000000'
  , 'pASIInLakhs': '10 Lakhs'

  , 'pAPremium': 0
  , 'earningMember': "No"
           ,'isPAdefault':false
     ,'isPAmandatory':false
    ,'chbmandatory':false
     ,'abhimandotory':false

  , 'riskfactor': 1
  , 'chronic': 'NCHR'


  , 'criticalillness': false
  , 'cIfactor': ''
  , 'cISI': '2000000'
  , 'cIPremium': 0

  , 'internationalcoverage': false
  , 'iCSI': '30000000'
  , 'iCPremium': ''


  , 'hospitalcashcover': false
  , 'hCPremium': ''

  , 'roomtypecover': false
  , 'roomfactor': 1
  , 'roomtypestring': 'Single AC'
  , 'futuresecure': false
  , 'fCPremium': 0

  , 'cancerhospitalization': false
  , 'cHPremium': 0
  , 'vaccinecover': false
  , 'vCSI': 1000
  , 'vCPremium': 0

  , 'teleopd': false
  , 'tOPremium': 0

},
{
  'name': '',
  'member': 'Grandmother',
  'floater': 'grandmother',
  'iskid': false,
  'gender': 'Female',
  'sum': 'sI_1000000',
  'sumtoshow': 1000000,
  'suminlakhs': '10 Lakhs',
        'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




  'id': '17',
   'age': 0,
  'selected': false,
  'preselected': false,

  'pE002': '0',
  'pE003': '0',
  'pE009': '0',
  'pE010': '0'
  , 'premium': ''
  , 'dieseasepremium': ''
  , 'dieseasecounter': 0, 'premium2': ''
  , 'img': 'assets/images/mother.png'
  , 'ageerror': false

  , 'abhiprotect': false
  , 'abhiPremium': ''
  , 'personalaccident': false
  , 'pASI': '1000000'
  , 'pASIInLakhs': '10 Lakhs'

  , 'pAPremium': 0
  , 'earningMember': "No"
           ,'isPAdefault':false
     ,'isPAmandatory':false
    ,'chbmandatory':false
     ,'abhimandotory':false

  , 'riskfactor': 1
  , 'chronic': 'NCHR'


  , 'criticalillness': false
  , 'cIfactor': ''
  , 'cISI': '2000000'
  , 'cIPremium': 0

  , 'internationalcoverage': false
  , 'iCSI': '30000000'
  , 'iCPremium': ''


  , 'hospitalcashcover': false
  , 'hCPremium': ''

  , 'roomtypecover': false
  , 'roomfactor': 1
  , 'roomtypestring': 'Single AC'
  , 'futuresecure': false
  , 'fCPremium': 0

  , 'cancerhospitalization': false
  , 'cHPremium': 0
  , 'vaccinecover': false
  , 'vCSI': 1000
  , 'vCPremium': 0

  , 'teleopd': false

}
,
    {
      'name': '',
      'member': 'Son-in-law',
      'iskid': false,
      'floater': 'soninlaw',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '18',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Daughter-in-law',
      'iskid': false,
      'floater': 'daughterinlaw',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '19',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Nephew',
      'iskid': false,
      'floater': 'nephew',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,


      'id': '20',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Niece',
      'iskid': false,
      'floater': 'niece',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,


      'id': '21',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Brother-in-law',
      'iskid': false,
      'floater': 'brotherinlaw',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,


      'id': '22',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/self.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Sister-in-law',
      'iskid': false,
      'floater': 'sisterinlaw',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,




      'id': '23',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/spouse.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Grandson',
      'iskid': false,
      'floater': 'grandson',
      'gender': 'Male',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,

      'id': '24',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/son.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },
    {
      'name': '',
      'member': 'Granddaughter',
      'iskid': false,
      'floater': 'granddaughter',
      'gender': 'Female',
      'sum': 'sI_1000000',
      'sumtoshow': 1000000,
      'suminlakhs': '10 Lakhs',
            'waiver':false
      ,'opd':false
      ,      'opdpremium':0
      , 'opdSI':15000
      ,

      'id': '25',
       'age': 0,
      'selected': false,
      'preselected': false,

      'pE002': '0',
      'pE003': '0',
      'pE009': '0',
      'pE010': '0'
      , 'premium': ''
      , 'dieseasepremium': ''
      , 'dieseasecounter': 0, 'premium2': ''
      , 'img': 'assets/images/daughter.png'
      , 'ageerror': false

      , 'abhiprotect': false
      , 'abhiPremium': ''
      , 'personalaccident': false
      , 'pASI': '1000000'
      , 'pASIInLakhs': '10 Lakhs'

      , 'pAPremium': 0
      , 'earningMember': "No"
               ,'isPAdefault':false
         ,'isPAmandatory':false
        ,'chbmandatory':false
         ,'abhimandotory':false

      , 'riskfactor': 1
      , 'chronic': 'NCHR'


      , 'criticalillness': false
      , 'cIfactor': ''
      , 'cISI': '2000000'
      , 'cIPremium': 0

      , 'internationalcoverage': false
      , 'iCSI': '30000000'
      , 'iCPremium': ''


      , 'hospitalcashcover': false
      , 'hCPremium': ''

      , 'roomtypecover': false
      , 'roomfactor': 1
      , 'roomtypestring': 'Single AC'
      , 'futuresecure': false
      , 'fCPremium': 0

      , 'cancerhospitalization': false
      , 'cHPremium': 0
      , 'vaccinecover': false
      , 'vCSI': 1000
      , 'vCPremium': 0

      , 'teleopd': false
      , 'tOPremium': 0

    },


  ]





        }
