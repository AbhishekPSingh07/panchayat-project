/* ============================================================
   ALL WEBSITE CONTENT THAT CHANGES IS IN THIS FILE.
   Text in three languages is written as [English, Marathi, Hindi].
   Leave a value as "" if it is not known: the site will say so.
   ============================================================ */
const GP = {
  village:  ["Vasantrao Naik Nagar", "वसंतराव नाईक नगर", "वसंतराव नाईक नगर"],
  samiti:   ["Akkalkot", "अक्कलकोट", "अक्कलकोट"],
  taluka:   ["Akkalkot", "अक्कलकोट", "अक्कलकोट"],
  district: ["Solapur", "सोलापूर", "सोलापुर"],
  state:    ["Maharashtra", "महाराष्ट्र", "महाराष्ट्र"],

  population: { total: 1250, families: 125, male: 550, female: 700 },

  // photo: put the picture in this folder and write its name, e.g. "sarpanch.jpg"
  officials: [
    { name: ["Dhanabai Khemu Rathod", "धनाबाई खेमू राठोड", "धनाबाई खेमू राठोड"],
      role: ["Sarpanch", "सरपंच", "सरपंच"], photo: "" },
    { name: ["Pritam Shankar Pawar", "प्रितम शंकर पवार", "प्रीतम शंकर पवार"],
      role: ["Deputy Sarpanch", "उपसरपंच", "उपसरपंच"], photo: "" },
    { name: ["Abhilasha Shivaji Kharatmal", "अभिलाषा शिवाजी खरटमल", "अभिलाषा शिवाजी खरटमल"],
      role: ["Gram Panchayat Officer", "ग्रामपंचायत अधिकारी", "ग्राम पंचायत अधिकारी"], photo: "" },
  ],

  contact: { phone: "", email: "", pincode: "", hours: "" },

  // Example: { date: "2027-01-26", text: ["Gram Sabha at 10 am", "ग्रामसभा सकाळी १० वाजता", "ग्राम सभा सुबह 10 बजे"], file: "documents/notice.pdf" },
  // date can be left as "".
  notices: [
    { date: "", text: ["Welcome to the digital Gram Panchayat portal", "डिजिटल ग्रामपंचायत पोर्टलवर आपले स्वागत आहे", "डिजिटल ग्राम पंचायत पोर्टल पर आपका स्वागत है"], file: "" },
  ],

  // Moving banner on the home page. page: about, administration, services, funds, works, rti or contact.
  slideSeconds: 5,
  slides: [
    { photo: "images/slide1.jpg", page: "about",
      title: ["Welcome to Vasantrao Naik Nagar", "वसंतराव नाईक नगरमध्ये आपले स्वागत आहे", "वसंतराव नाईक नगर में आपका स्वागत है"],
      text: ["Experience transparent governance", "पारदर्शक ग्रामीण प्रशासनाचा अनुभव घ्या", "पारदर्शी शासन का अनुभव लें"],
      button: ["Learn More", "अधिक जाणून घ्या", "और जानें"] },
    { photo: "images/slide2.svg", page: "services",
      title: ["Gram Panchayat Services", "ग्रामपंचायत सेवा", "ग्राम पंचायत सेवाएं"],
      text: ["Certificates and services available at the office", "कार्यालयात उपलब्ध प्रमाणपत्रे व सेवा", "कार्यालय में उपलब्ध प्रमाणपत्र और सेवाएं"],
      button: ["View Services", "सेवा पहा", "सेवाएं देखें"] },
    { photo: "images/slide3.avif", page: "works",
      title: ["Development Projects", "विकास प्रकल्प", "विकास परियोजनाएं"],
      text: ["Ongoing and completed works in the village", "गावातील सुरू असलेली व पूर्ण झालेली कामे", "गांव के जारी और पूर्ण कार्य"],
      button: ["View Projects", "प्रकल्प पहा", "परियोजनाएं देखें"] },
  ],

  // Honorable Ministers and Officials. Update when a post changes hands.
  ministers: [
    { photo: "images/fadnavis.jpg", name: ["Devendra Fadnavis", "देवेंद्र फडणवीस", "देवेंद्र फडणवीस"],
      role: ["Hon'ble Chief Minister", "मा. मुख्यमंत्री", "माननीय मुख्यमंत्री"] },
    { photo: "images/shinde.jpg", name: ["Eknath Shinde", "एकनाथ शिंदे", "एकनाथ शिंदे"],
      role: ["Hon'ble Deputy Chief Minister", "मा. उपमुख्यमंत्री", "माननीय उपमुख्यमंत्री"] },
    { photo: "images/pawar.jpg", name: ["Sunetra Ajit Pawar", "सुनेत्रा अजित पवार", "सुनेत्रा अजित पवार"],
      role: ["Hon'ble Deputy Chief Minister", "मा. उपमुख्यमंत्री", "माननीय उपमुख्यमंत्री"] },
    { photo: "images/gore.jpg", name: ["Jaykumar Gore", "जयकुमार गोरे", "जयकुमार गोरे"],
      role: ["Hon'ble Minister, Rural Development & Panchayat Raj", "मा. मंत्री, ग्रामविकास व पंचायत राज", "माननीय मंत्री, ग्रामीण विकास और पंचायत राज"] },
    { photo: "images/kadam.jpg", name: ["Yogesh Kadam", "योगेश कदम", "योगेश कदम"],
      role: ["Hon'ble Minister of State, Rural Development & Panchayat Raj", "मा. राज्यमंत्री, ग्रामविकास व पंचायत राज", "माननीय राज्य मंत्री, ग्रामीण विकास और पंचायत राज"] },
    { photo: "images/pulkundwar.jpg", name: ["Dr. Chandrakant Pulkundwar", "डॉ. चंद्रकांत पुलकुंडवार", "डॉ. चंद्रकांत पुलकुंडवार"],
      role: ["Principal Secretary, Rural Development Department", "प्रधान सचिव, ग्रामविकास विभाग", "प्रधान सचिव, ग्रामीण विकास विभाग"] },
  ],

  services: [
    { name: ["Birth certificate", "जन्म प्रमाणपत्र", "जन्म प्रमाणपत्र"],
      about: ["Registration of a birth in the village and a copy of the certificate.", "गावातील जन्माची नोंद व प्रमाणपत्राची प्रत.", "गांव में जन्म का पंजीकरण और प्रमाणपत्र की प्रति।"] },
    { name: ["Death certificate", "मृत्यू प्रमाणपत्र", "मृत्यु प्रमाणपत्र"],
      about: ["Registration of a death in the village and a copy of the certificate.", "गावातील मृत्यूची नोंद व प्रमाणपत्राची प्रत.", "गांव में मृत्यु का पंजीकरण और प्रमाणपत्र की प्रति।"] },
    { name: ["Marriage registration", "विवाह नोंदणी", "विवाह पंजीकरण"],
      about: ["Registration of a marriage and the marriage certificate.", "विवाहाची नोंदणी व विवाह प्रमाणपत्र.", "विवाह का पंजीकरण और विवाह प्रमाणपत्र।"] },
    { name: ["Property assessment extract (Form 8)", "नमुना ८ चा उतारा", "नमूना 8 का उद्धरण"],
      about: ["Extract from the house and property tax assessment register.", "घर व मालमत्ता कर आकारणी नोंदवहीचा उतारा.", "घर और संपत्ति कर निर्धारण रजिस्टर का उद्धरण।"] },
    { name: ["No-dues certificate", "थकबाकी नसल्याचा दाखला", "बकाया न होने का प्रमाणपत्र"],
      about: ["Confirms that no Gram Panchayat tax is pending.", "ग्रामपंचायतीची कोणतीही कर थकबाकी नसल्याचा दाखला.", "ग्राम पंचायत का कोई कर बकाया न होने का प्रमाण।"] },
    { name: ["Below Poverty Line certificate", "दारिद्र्यरेषेखालील असल्याचा दाखला", "गरीबी रेखा से नीचे का प्रमाणपत्र"],
      about: ["For families whose name is on the BPL list.", "दारिद्र्यरेषेखालील यादीत नाव असलेल्या कुटुंबांसाठी.", "जिन परिवारों का नाम बीपीएल सूची में है।"] },
    { name: ["Destitute certificate", "निराधार असल्याचा दाखला", "निराश्रित प्रमाणपत्र"],
      about: ["For residents without support, for use in welfare schemes.", "निराधार रहिवाशांसाठी, कल्याणकारी योजनांकरिता.", "निराश्रित निवासियों के लिए, कल्याण योजनाओं हेतु।"] },
  ],

  // Amounts in rupees, digits only.
  // Example: { year: "2026-27", source: ["15th Finance Commission", "१५ वा वित्त आयोग", "15वां वित्त आयोग"], received: 500000, spent: 320000 },
  funds: [],

  // status: "ongoing" or "completed". Amount in rupees, digits only.
  // Example: { name: ["Cement road", "सिमेंट रस्ता", "सीमेंट सड़क"], year: "2026-27", fund: "", cost: 300000, status: "ongoing" },
  works: [],

  // RTI documents. Put the PDF in the "documents" folder and write "documents/name.pdf" in file.
  rtiDocuments: [
    { name: ["Organisation, functions and duties", "ग्रामपंचायतीची रचना, कार्ये व कर्तव्ये", "संगठन, कार्य और कर्तव्य"], file: "" },
    { name: ["Powers and duties of officers and employees", "अधिकारी व कर्मचाऱ्यांचे अधिकार व कर्तव्ये", "अधिकारियों और कर्मचारियों की शक्तियां और कर्तव्य"], file: "" },
    { name: ["Decision-making procedure", "निर्णय घेण्याची कार्यपद्धती", "निर्णय लेने की प्रक्रिया"], file: "" },
    { name: ["Norms for carrying out functions", "कामकाजासाठी ठरवलेली मानके", "कार्यों के निर्वहन के मानदंड"], file: "" },
    { name: ["Rules, regulations and manuals", "नियम, विनियम व नियमपुस्तिका", "नियम, विनियम और नियमावली"], file: "" },
    { name: ["Categories of documents held", "उपलब्ध दस्तऐवजांचे प्रकार", "उपलब्ध दस्तावेजों की श्रेणियां"], file: "" },
    { name: ["Arrangements for public consultation", "लोकांशी विचारविनिमयाची व्यवस्था", "जन परामर्श की व्यवस्था"], file: "" },
    { name: ["Committees and minutes of meetings", "समित्या व सभांची इतिवृत्ते", "समितियां और बैठकों के कार्यवृत्त"], file: "" },
    { name: ["Directory of officers and employees", "अधिकारी व कर्मचाऱ्यांची सूची", "अधिकारियों और कर्मचारियों की निर्देशिका"], file: "" },
    { name: ["Monthly pay of officers and employees", "अधिकारी व कर्मचाऱ्यांचे मासिक वेतन", "अधिकारियों और कर्मचारियों का मासिक वेतन"], file: "" },
    { name: ["Budget, plans and expenditure", "अर्थसंकल्प, योजना व खर्च", "बजट, योजनाएं और व्यय"], file: "" },
    { name: ["Subsidy programmes and beneficiaries", "अनुदान कार्यक्रम व लाभार्थी", "सब्सिडी कार्यक्रम और लाभार्थी"], file: "" },
    { name: ["Concessions, permits and authorisations", "सवलती, परवाने व प्राधिकारपत्रे", "रियायतें, परमिट और प्राधिकरण"], file: "" },
    { name: ["Information held in electronic form", "इलेक्ट्रॉनिक स्वरूपातील माहिती", "इलेक्ट्रॉनिक रूप में उपलब्ध जानकारी"], file: "" },
    { name: ["Facilities for citizens to obtain information", "नागरिकांना माहिती मिळवण्यासाठी सुविधा", "नागरिकों के लिए जानकारी पाने की सुविधाएं"], file: "" },
    { name: ["Public Information Officers", "जन माहिती अधिकारी", "जन सूचना अधिकारी"], file: "" },
    { name: ["Other prescribed information", "इतर विहित माहिती", "अन्य निर्धारित जानकारी"], file: "" },
  ],

  links: [
    ["eGramSwaraj", "https://egramswaraj.gov.in/"],
    ["Aaple Sarkar", "https://aaplesarkar.mahaonline.gov.in/"],
    ["Digital India", "https://www.digitalindia.gov.in/"],
  ],
};
