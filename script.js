const STORAGE_KEY = "pgc_questions_v1";

// BBS 1st Year practice questions (IDs 101–150).
const starterQuestions = [
  {id:101,title:"What is communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Communication is the process of sharing information, ideas, thoughts and feelings between two or more people."]},
  {id:102,title:"What are the main elements of communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["The main elements are sender, message, encoding, channel, receiver, decoding and feedback."]},
  {id:103,title:"What is business communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Business communication is the exchange of information within and outside an organization for business purposes."]},
  {id:104,title:"What is a paragraph?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A paragraph is a group of related sentences that discuss one main idea."]},
  {id:105,title:"What is an essay?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["An essay is a piece of writing that explains or discusses a particular topic."]},
  {id:106,title:"What is a formal letter?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A formal letter is an official written message used for business, professional or administrative purposes."]},
  {id:107,title:"What is a report?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A report is a formal document that presents information, findings and recommendations about a particular subject."]},
  {id:108,title:"What is active voice?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Active voice is a sentence structure in which the subject performs the action. Example: The manager leads the team."]},
  {id:109,title:"What is passive voice?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Passive voice is a sentence structure in which the subject receives the action. Example: The team is led by the manager."]},
  {id:110,title:"What is a summary?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A summary is a short version of a longer text that presents its main ideas."]},
  {id:111,title:"What is statistics?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Statistics is the science of collecting, organizing, presenting, analyzing and interpreting numerical data."]},
  {id:112,title:"What is data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Data refers to facts, figures and information collected for analysis."]},
  {id:113,title:"What are primary data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Primary data are original data collected directly by a researcher for a specific purpose."]},
  {id:114,title:"What are secondary data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Secondary data are data already collected by another person or organization."]},
  {id:115,title:"What is arithmetic mean?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Arithmetic mean is the average of a set of values. Formula: Mean = Sum of observations ÷ Number of observations."]},
  {id:116,title:"What is median?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Median is the middle value of a data set arranged in ascending or descending order."]},
  {id:117,title:"What is mode?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Mode is the value that occurs most frequently in a data set."]},
  {id:118,title:"What is range?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Range is the difference between the highest and lowest values. Formula: Range = Highest value − Lowest value."]},
  {id:119,title:"What is standard deviation?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Standard deviation measures how far data values are spread around their mean."]},
  {id:120,title:"What is correlation?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Correlation measures the degree and direction of relationship between two variables."]},
  {id:121,title:"What is microeconomics?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Microeconomics is the study of individual economic units, such as consumers, households and firms."]},
  {id:122,title:"What is demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Demand is the quantity of a product consumers are willing and able to buy at a given price and time."]},
  {id:123,title:"What is supply?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Supply is the quantity of a product producers are willing and able to sell at a given price and time."]},
  {id:124,title:"What is the law of demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Other things remaining constant, when price increases, quantity demanded decreases, and when price decreases, quantity demanded increases."]},
  {id:125,title:"What is the law of supply?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Other things remaining constant, when price increases, quantity supplied generally increases."]},
  {id:126,title:"What is market equilibrium?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Market equilibrium occurs when quantity demanded equals quantity supplied."]},
  {id:127,title:"What is utility?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Utility is the satisfaction a consumer receives from consuming a good or service."]},
  {id:128,title:"What is opportunity cost?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Opportunity cost is the value of the next best alternative sacrificed when making a choice."]},
  {id:129,title:"What is elasticity of demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Elasticity of demand measures how much quantity demanded changes in response to a change in price or another factor."]},
  {id:130,title:"What is production?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Production is the process of converting inputs such as land, labour and capital into goods and services."]},
  {id:131,title:"What is accounting?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Accounting is the process of recording, classifying, summarizing and interpreting financial transactions."]},
  {id:132,title:"What is an asset?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["An asset is a resource owned or controlled by a business that has economic value."]},
  {id:133,title:"What is a liability?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A liability is an amount that a business owes to outsiders."]},
  {id:134,title:"What is capital?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Capital is the owner's investment in a business."]},
  {id:135,title:"What is a journal?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A journal is the book of original entry where financial transactions are first recorded."]},
  {id:136,title:"What is a ledger?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A ledger is a book that contains individual accounts used to classify financial transactions."]},
  {id:137,title:"What is a trial balance?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A trial balance is a statement prepared to check whether total debit balances equal total credit balances."]},
  {id:138,title:"What is depreciation?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Depreciation is the systematic allocation of the depreciable amount of a fixed asset over its useful life."]},
  {id:139,title:"What is a balance sheet?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A balance sheet is a financial statement that shows the assets, liabilities and owner's equity of a business on a particular date."]},
  {id:140,title:"What is profit?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Profit is the excess of revenue over expenses during a particular accounting period."]},
  {id:141,title:"What is management?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Management is the process of planning, organizing, staffing, directing and controlling resources to achieve organizational goals."]},
  {id:142,title:"What are the main functions of management?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["The main functions are planning, organizing, staffing, directing and controlling."]},
  {id:143,title:"What is planning?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Planning is deciding in advance what to do, how to do it, when to do it and who will do it."]},
  {id:144,title:"What is organizing?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Organizing is arranging resources and activities to achieve organizational objectives."]},
  {id:145,title:"What is leadership?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Leadership is the ability to influence and guide people toward achieving common goals."]},
  {id:146,title:"What is motivation?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Motivation is the process of encouraging people to work willingly toward desired goals."]},
  {id:147,title:"What is delegation?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Delegation is the process of assigning authority and responsibility to subordinates to perform specific tasks."]},
  {id:148,title:"What is coordination?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Coordination is the process of combining different activities and efforts to achieve common objectives."]},
  {id:149,title:"What is controlling?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Controlling is the process of measuring performance, comparing it with plans and correcting deviations."]},
  {id:150,title:"What is decision-making?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Decision-making is the process of selecting the best alternative from available options to solve a problem."]}
];
// Nepali translations for all 50 built-in questions and answers.
// Format: question ID -> [Nepali question, Nepali answer]
const nepaliQuestions = {
  101:["सञ्चार भनेको के हो?","सञ्चार भनेको दुई वा दुईभन्दा बढी व्यक्तिबीच सूचना, विचार, सोच र भावना आदानप्रदान गर्ने प्रक्रिया हो।"],
  102:["सञ्चारका मुख्य तत्वहरू के हुन्?","सञ्चारका मुख्य तत्वहरू प्रेषक, सन्देश, संकेतकरण, माध्यम, प्राप्तकर्ता, संकेतको अर्थ बुझ्ने प्रक्रिया र प्रतिक्रिया हुन्।"],
  103:["व्यावसायिक सञ्चार भनेको के हो?","व्यावसायिक सञ्चार भनेको व्यावसायिक उद्देश्यका लागि संस्थाभित्र र बाहिर सूचना आदानप्रदान गर्ने प्रक्रिया हो।"],
  104:["अनुच्छेद भनेको के हो?","अनुच्छेद भनेको एउटा मुख्य विचारसँग सम्बन्धित वाक्यहरूको समूह हो।"],
  105:["निबन्ध भनेको के हो?","निबन्ध भनेको कुनै विशेष विषयको व्याख्या वा छलफल गर्ने लेख हो।"],
  106:["औपचारिक पत्र भनेको के हो?","औपचारिक पत्र भनेको व्यावसायिक, पेसागत वा प्रशासनिक प्रयोजनका लागि लेखिने आधिकारिक पत्र हो।"],
  107:["प्रतिवेदन भनेको के हो?","प्रतिवेदन भनेको कुनै विषयको सूचना, निष्कर्ष र सुझाव प्रस्तुत गर्ने औपचारिक दस्तावेज हो।"],
  108:["कर्तृवाच्य भनेको के हो?","कर्तृवाच्यमा कर्ताले काम गर्दछ। उदाहरण: व्यवस्थापकले टोलीको नेतृत्व गर्छ।"],
  109:["कर्मवाच्य भनेको के हो?","कर्मवाच्यमा काम गर्ने व्यक्तिभन्दा काम वा कर्मलाई प्राथमिकता दिइन्छ। उदाहरण: टोलीको नेतृत्व व्यवस्थापकद्वारा गरिन्छ।"],
  110:["सारांश भनेको के हो?","सारांश भनेको लामो पाठका मुख्य विचारहरूलाई छोटकरीमा प्रस्तुत गरिएको रूप हो।"],
  111:["तथ्याङ्कशास्त्र भनेको के हो?","तथ्याङ्कशास्त्र भनेको संख्यात्मक तथ्याङ्क सङ्कलन, वर्गीकरण, प्रस्तुतीकरण, विश्लेषण र व्याख्या गर्ने विज्ञान हो।"],
  112:["तथ्याङ्क भनेको के हो?","तथ्याङ्क भनेको विश्लेषणका लागि सङ्कलन गरिएका तथ्य, अंक र सूचनाहरू हुन्।"],
  113:["प्राथमिक तथ्याङ्क भनेको के हो?","प्राथमिक तथ्याङ्क भनेको अनुसन्धानकर्ताले विशेष उद्देश्यका लागि प्रत्यक्ष रूपमा सङ्कलन गरेको मौलिक तथ्याङ्क हो।"],
  114:["द्वितीयक तथ्याङ्क भनेको के हो?","द्वितीयक तथ्याङ्क भनेको अन्य व्यक्ति वा संस्थाले पहिले नै सङ्कलन गरेको तथ्याङ्क हो।"],
  115:["अंकगणितीय औसत भनेको के हो?","अंकगणितीय औसत भनेको तथ्याङ्कहरूको औसत मान हो। सूत्र: औसत = सबै मानहरूको योगफल ÷ मानहरूको संख्या।"],
  116:["मध्यिका भनेको के हो?","मध्यिका भनेको तथ्याङ्कलाई बढ्दो वा घट्दो क्रममा राख्दा बीचमा पर्ने मान हो।"],
  117:["बहुलक भनेको के हो?","बहुलक भनेको तथ्याङ्कमा सबैभन्दा धेरै पटक दोहोरिने मान हो।"],
  118:["परास भनेको के हो?","परास भनेको सबैभन्दा ठूलो र सबैभन्दा सानो मानबीचको अन्तर हो। सूत्र: परास = उच्चतम मान − न्यूनतम मान।"],
  119:["प्रमाप विचलन भनेको के हो?","प्रमाप विचलनले तथ्याङ्कका मानहरू औसतबाट कति फैलिएका छन् भन्ने मापन गर्छ।"],
  120:["सहसम्बन्ध भनेको के हो?","सहसम्बन्ध भनेको दुई चरबीचको सम्बन्धको दिशा र मात्रा मापन गर्ने विधि हो।"],
  121:["सूक्ष्म अर्थशास्त्र भनेको के हो?","सूक्ष्म अर्थशास्त्र भनेको उपभोक्ता, परिवार र फर्मजस्ता व्यक्तिगत आर्थिक एकाइहरूको अध्ययन हो।"],
  122:["माग भनेको के हो?","माग भनेको निश्चित मूल्य र समयमा उपभोक्ताले किन्न चाहेको र किन्न सक्ने वस्तुको मात्रा हो।"],
  123:["आपूर्ति भनेको के हो?","आपूर्ति भनेको निश्चित मूल्य र समयमा उत्पादकले बिक्री गर्न चाहेको र गर्न सक्ने वस्तुको मात्रा हो।"],
  124:["मागको नियम भनेको के हो?","अन्य कुरा स्थिर रहेमा मूल्य बढ्दा मागको मात्रा घट्छ र मूल्य घट्दा मागको मात्रा बढ्छ।"],
  125:["आपूर्तिको नियम भनेको के हो?","अन्य कुरा स्थिर रहेमा मूल्य बढ्दा आपूर्तिको मात्रा सामान्यतया बढ्छ।"],
  126:["बजार सन्तुलन भनेको के हो?","मागको मात्रा र आपूर्तिको मात्रा बराबर हुने अवस्थालाई बजार सन्तुलन भनिन्छ।"],
  127:["उपयोगिता भनेको के हो?","वस्तु वा सेवाको उपभोगबाट उपभोक्ताले प्राप्त गर्ने सन्तुष्टिलाई उपयोगिता भनिन्छ।"],
  128:["अवसर लागत भनेको के हो?","कुनै निर्णय गर्दा त्यागिएको अर्को उत्तम विकल्पको मूल्यलाई अवसर लागत भनिन्छ।"],
  129:["मागको लोच भनेको के हो?","मूल्य वा अन्य तत्वमा परिवर्तन हुँदा मागको मात्रामा कति परिवर्तन हुन्छ भन्ने मापनलाई मागको लोच भनिन्छ।"],
  130:["उत्पादन भनेको के हो?","भूमि, श्रम र पुँजीजस्ता साधन प्रयोग गरी वस्तु तथा सेवा तयार गर्ने प्रक्रियालाई उत्पादन भनिन्छ।"],
  131:["लेखाशास्त्र भनेको के हो?","लेखाशास्त्र भनेको वित्तीय कारोबारको अभिलेख राख्ने, वर्गीकरण गर्ने, सारांश बनाउने र व्याख्या गर्ने प्रक्रिया हो।"],
  132:["सम्पत्ति भनेको के हो?","सम्पत्ति भनेको व्यवसायको स्वामित्व वा नियन्त्रणमा रहेको आर्थिक मूल्य भएको स्रोत हो।"],
  133:["दायित्व भनेको के हो?","दायित्व भनेको व्यवसायले बाहिरी पक्षलाई तिर्नुपर्ने रकम वा ऋण हो।"],
  134:["पुँजी भनेको के हो?","पुँजी भनेको व्यवसायमा मालिकले लगानी गरेको रकम हो।"],
  135:["जर्नल भनेको के हो?","जर्नल भनेको वित्तीय कारोबार पहिलो पटक अभिलेख गरिने प्रारम्भिक लेखा पुस्तक हो।"],
  136:["खाता बही भनेको के हो?","खाता बही भनेको वित्तीय कारोबारलाई छुट्टाछुट्टै खातामा वर्गीकरण गरी राखिने पुस्तक हो।"],
  137:["परीक्षण सन्तुलन भनेको के हो?","परीक्षण सन्तुलन भनेको कुल डेबिट र कुल क्रेडिट रकम बराबर छन् कि छैनन् जाँच गर्न तयार गरिने विवरण हो।"],
  138:["ह्रासकट्टी भनेको के हो?","स्थिर सम्पत्तिको उपयोगी जीवन अवधिभर त्यसको मूल्य घटेको रकम व्यवस्थित रूपमा बाँड्ने प्रक्रियालाई ह्रासकट्टी भनिन्छ।"],
  139:["वासलात भनेको के हो?","वासलात भनेको कुनै निश्चित मितिमा व्यवसायको सम्पत्ति, दायित्व र मालिकको पुँजी देखाउने वित्तीय विवरण हो।"],
  140:["नाफा भनेको के हो?","कुनै लेखा अवधिमा आम्दानी खर्चभन्दा बढी भएको रकमलाई नाफा भनिन्छ।"],
  141:["व्यवस्थापन भनेको के हो?","व्यवस्थापन भनेको संस्थाको लक्ष्य प्राप्त गर्न योजना बनाउने, संगठन गर्ने, कर्मचारी व्यवस्थापन गर्ने, निर्देशन दिने र नियन्त्रण गर्ने प्रक्रिया हो।"],
  142:["व्यवस्थापनका मुख्य कार्यहरू के हुन्?","व्यवस्थापनका मुख्य कार्यहरू योजना, संगठन, कर्मचारी व्यवस्थापन, निर्देशन र नियन्त्रण हुन्।"],
  143:["योजना भनेको के हो?","के गर्ने, कसरी गर्ने, कहिले गर्ने र कसले गर्ने भन्ने कुरा पहिले नै निर्धारण गर्ने प्रक्रियालाई योजना भनिन्छ।"],
  144:["संगठन भनेको के हो?","संस्थाको उद्देश्य प्राप्त गर्न स्रोत र क्रियाकलापहरू व्यवस्थित गर्ने प्रक्रियालाई संगठन भनिन्छ।"],
  145:["नेतृत्व भनेको के हो?","साझा लक्ष्य प्राप्त गर्न मानिसहरूलाई प्रभाव पार्ने र मार्गदर्शन गर्ने क्षमतालाई नेतृत्व भनिन्छ।"],
  146:["अभिप्रेरणा भनेको के हो?","मानिसहरूलाई इच्छापूर्वक लक्ष्य प्राप्तिका लागि काम गर्न उत्साहित गर्ने प्रक्रियालाई अभिप्रेरणा भनिन्छ।"],
  147:["अधिकार प्रत्यायोजन भनेको के हो?","विशेष कार्य पूरा गर्न मातहतका कर्मचारीलाई अधिकार र जिम्मेवारी प्रदान गर्ने प्रक्रियालाई अधिकार प्रत्यायोजन भनिन्छ।"],
  148:["समन्वय भनेको के हो?","साझा उद्देश्य प्राप्त गर्न विभिन्न क्रियाकलाप र प्रयासहरूलाई मिलाउने प्रक्रियालाई समन्वय भनिन्छ।"],
  149:["नियन्त्रण भनेको के हो?","कार्यसम्पादन मापन गर्ने, योजनासँग तुलना गर्ने र कमजोरी सुधार गर्ने प्रक्रियालाई नियन्त्रण भनिन्छ।"],
  150:["निर्णय निर्माण भनेको के हो?","समस्या समाधान गर्न उपलब्ध विकल्पहरूमध्ये सबैभन्दा राम्रो विकल्प छनोट गर्ने प्रक्रियालाई निर्णय निर्माण भनिन्छ।"]
};

const nepaliSubjects = {
  "Business English":"व्यावसायिक अंग्रेजी",
  "Business Statistics":"व्यावसायिक तथ्याङ्कशास्त्र",
  "Microeconomics":"सूक्ष्म अर्थशास्त्र",
  "Financial Accounting":"वित्तीय लेखाशास्त्र",
  "Principles of Management":"व्यवस्थापनका सिद्धान्त"
};

let questions = loadQuestions();
let activeSubject = "All";
let nepali = false;

function loadQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      const savedIds = new Set(saved.map(q => q.id));
      return [...starterQuestions.filter(q => !savedIds.has(q.id)), ...saved];
    }
    return starterQuestions;
  } catch {
    return starterQuestions;
  }
}

function saveQuestions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
}

function questionTitle(q) {
  return nepali && nepaliQuestions[q.id] ? nepaliQuestions[q.id][0] : q.title;
}

function questionAnswers(q) {
  if (nepali && nepaliQuestions[q.id]) {
    return [nepaliQuestions[q.id][1], ...(q.answers || []).slice(1)];
  }
  return q.answers || [];
}

function subjectName(subject) {
  return nepali ? (nepaliSubjects[subject] || subject) : subject;
}
function renderQuestions() {
  const searchInput = document.getElementById("searchInput");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const filtered = questions.filter(q => {
    const translatedTitle = questionTitle(q);
    const translatedAnswers = questionAnswers(q).join(" ");
    const translatedSubject = subjectName(q.subject);

    const searchable = [
      q.title,
      translatedTitle,
      q.details,
      translatedAnswers,
      q.subject,
      translatedSubject
    ].join(" ").toLowerCase();

    return (activeSubject === "All" || q.subject === activeSubject) &&
      searchable.includes(query);
  });

  const list = document.getElementById("questionList");
  const emptyState = document.getElementById("emptyState");

  if (!list || !emptyState) return;

  emptyState.hidden = filtered.length !== 0;

  list.innerHTML = filtered.slice().reverse().map(q => `
    <article class="question-card">
      <div class="question-meta">
        <span class="tag">${escapeHTML(subjectName(q.subject))}</span>
        <span>${new Date(q.date).toLocaleDateString(nepali ? "ne-NP" : "en-US")}</span>
      </div>

      <h3>${escapeHTML(questionTitle(q))}</h3>

      ${q.details ? `<p>${escapeHTML(nepali && starterQuestions.some(s => s.id === q.id) ? "बीबीएस प्रथम वर्षको अभ्यास प्रश्न।" : q.details)}</p>` : ""}

      <div class="answer-row">
        <input
          id="answer-${q.id}"
          placeholder="${nepali ? "उत्तर लेख्नुहोस्..." : "Write a helpful answer..."}"
          maxlength="700"
          aria-label="${nepali ? "उत्तर लेख्नुहोस्" : "Write an answer"}"
        >

        <button type="button" onclick="addAnswer(${q.id})">
          ${nepali ? "उत्तर दिनुहोस्" : "Answer"}
        </button>
      </div>

      ${questionAnswers(q).length ? `
        <div class="answers">
          ${questionAnswers(q).map(a => `
            <div class="answer">
              <strong>${nepali ? "उत्तर:" : "Answer:"}</strong>
              ${escapeHTML(a)}
            </div>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");
}

document.getElementById("questionForm").addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("questionTitle").value.trim();
  const subject = document.getElementById("questionSubject").value;
  const details = document.getElementById("questionDetails").value.trim();

  if (!title || !subject) return;

  questions.push({
    id: Date.now(),
    title,
    subject,
    details,
    date: new Date().toISOString(),
    answers: []
  });

  saveQuestions();
  e.target.reset();
  activeSubject = "All";

  document.querySelectorAll(".subject").forEach(button => {
    button.classList.toggle("active", button.dataset.subject === "All");
  });

  renderQuestions();
  document.getElementById("questions").scrollIntoView({behavior:"smooth"});
});

function addAnswer(id) {
  const input = document.getElementById(`answer-${id}`);
  if (!input) return;

  const answer = input.value.trim();
  if (!answer) return;

  const question = questions.find(q => String(q.id) === String(id));
  if (!question) return;

  question.answers = question.answers || [];
  question.answers.push(answer);

  saveQuestions();
  renderQuestions();
}

window.addAnswer = addAnswer;

document.getElementById("searchInput").addEventListener("input", renderQuestions);

document.querySelectorAll(".subject").forEach(button => {
  button.addEventListener("click", () => {
    activeSubject = button.dataset.subject;

    document.querySelectorAll(".subject").forEach(b => {
      b.classList.toggle("active", b === button);
    });

    renderQuestions();
  });
});

document.getElementById("languageBtn").addEventListener("click", () => {
  nepali = !nepali;

  const languageButton = document.getElementById("languageBtn");
  languageButton.textContent = nepali ? "English" : "नेपाली";

  // Translate static labels already marked with data-en and data-ne.
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = nepali ? (el.dataset.ne || el.dataset.en) : el.dataset.en;
  });

  // Re-render question cards so titles, subjects, answers and placeholders change too.
  document.documentElement.lang = nepali ? "ne" : "en";

  renderQuestions();
});

document.getElementById("year").textContent = new Date().getFullYear();

saveQuestions();
renderQuestions();
