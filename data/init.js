// const { db } = require("./schema.js");
const mongoose=require("mongoose");
const Geeta=require("../data/schema");

main()
.then((res)=>{
  console.log(res);
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/geeta');
}

// Geeta.updateMany({image:'db.geetas.updateMany({image:""})'});
// let data = [

//   {   
//     language: "Kannada",
//     chapter: 2,
//     verse: 33,
//     line1: "ನೀವು ಧರ್ಮಯುದ್ಧದಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳದಿದ್ದರೆ,",
//     line2: "ನಿಮ್ಮ ಸ್ವಧರ್ಮವನ್ನು ಕಳೆದು, ಪಾಪದಲ್ಲಿ ಮುಳುಗಿಕೊಳ್ಳುತ್ತೀರಿ.",
//     meaning: "ನೀವು ಈ ಧರ್ಮಯುದ್ಧದಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳದಿದ್ದರೆ, ನಿಮ್ಮ ರಕ್ಷಣೆಯೂ ಗೌರವವೂ ಕಳೆದು, ಪಾಪವಾಗಿ ಅವಳಾದೀರಿ."
//   },
//   {
//     language: "Kannada",
//     chapter: 2,
//     verse: 34,
//     line1: "ಅಕೀರ್ಥಿ ಮತ್ತು ಪೃಥ್ವಿಯಲ್ಲಿ ಎಲ್ಲಾ ಜೀವಿಗಳು ನಿಮ್ಮ ಬದರೆಯ ಕುರಿತು ಮಾತಾಡಲಿವೆ,",
//     line2: "ಮರಣಕ್ಕಿಂತ ಮೇಲಿರುವುದು ಗೌರವ ಮಾಡಲಾಗಿದೆ.",
//     meaning: "ನೀವು ಯುದ್ಧವನ್ನು ತ್ಯಜಿಸಿದರೆ, ಜನರು ನಿಮಗೆ coward ಮತ್ತು ತಪ್ಪು ಮಾಡಿ ಎಂದು ಹೇಳುತ್ತಾರೆ, ಇದು ಗೌರವ ತುಂಬಿದ ವ್ಯಕ್ತಿಗೆ ಮರಣಕ್ಕಿಂತ ಹೆಚ್ಚು ದುಃಖ."
//   },
//   {
//     language: "Kannada",
//     chapter: 2,
//     verse: 35,
//     line1: "ನೀವು ಮುಕ್ತಿಯಾಗದಿದ್ದರೆ, ಶತ್ರುಗಳು ನಿಮಗೆ ಕಷ್ಟಪಡುವುದರಿಂದ,",
//     line2: "ಪರಿಶುದ್ಧ ಬೋಧನೆಗಳು ಅವರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
//     meaning: "ನೀವು ಯುದ್ಧವನ್ನು ತ್ಯಜಿಸಿದರೆ, ಶತ್ರುಗಳು ನಿಮಗೆ ಭಯಮೂರ್ತಿಕವಾಗಿ ಬಲಾತ್ಕಾರ ಮಾಡಬಹುದು."
//   },
//   {
//     language: "Kannada",
//     chapter: 2,
//     verse: 36,
//     line1: "ಅನೇಕ ರೀತಿಯಲ್ಲಿ ಅನೇಕ ವರ್ಣಗಳನ್ನು ನೋಡಲು,",
//     line2: "ಅವರಿಗೆ ಒಳ್ಳೆಯ ಫಲವತ್ತಾಯದ ಕುರಿತು ಸೂಚಿಸು.",
//     meaning: "ನೀವು ಯಾರಾದರೂ ತಮ್ಮ ಘನತೆ ಹಾಗೂ ಶಕ್ತಿಯನ್ನು ಹೊತ್ತಿದ್ದೀರಿ."
//   },
//   {language: "Kannada",
//     chapter: 2,
//     verse: 37,
//     line1: "ಮರಣ ಹೋದೆ ಮಿತಿಯೊಂದಿಗೆ ಉಳಿದುಕೊಳ್ಳಿ,",
//     line2: "ವಿಜಯ ಅಥವಾ ಭೂಮಿಯಲ್ಲಿ ಸಾಧಿಸಲು.",
//     meaning: "ನೀವು ಸೋತಿದ್ದರೂ ನೀತಿವಂತತನವನ್ನು ಮುಂದುವರಿಸಿ."
//   },
//   {
//     language: "Kannada",
//     chapter: 2,
//     verse: 38,
//     line1: "ನಮ್ಮ ಶಕ್ತಿಯನ್ನು ಆವರಿಸಿ",
//     line2: "ನಮಗೆ ಅರ್ಹತೆ ಇದ್ದು.",
//     meaning: "ನೀವು ಹೇಗಾದರೂ ಉಳಿಯಲು ಸಾಹಸಗಳನ್ನು ಮಾಡಿ."
//   }
// ];



// Geeta.insertMany(data);


// Geeta.findOneAndUpdate({chapter:2},{image:"https://www.holy-bhagavad-gita.org/public/images/bg/2.jpg"})
// Geeta.findOneAndDelete({verse:33});

// let data = [
//   {
  
//     language: 'Kannada',
//     chapter: 2,
//     verse: 39,
//     line1: 'ಇತಿ ತೆ ಜ್ಞಾನಮಾಖ್ಯಾತಂ ಗುಹ್ಯಾದ್ಗುಹ್ಯತರಂ ಮಯಾ',
//     line2: 'ವಿಮೃಶ್ಯೈತದಶೇಷೇಣ ಯಥೆಚ್ಛಸಿ ತಥಾ ಕುರು ||',
//     meaning: 'ಈಗ ನಾನು ನಿಮಗೆ ಈ ಗೂಢವಾದ ಜ್ಞಾನವನ್ನು ವಿವರಿಸಿದೆ. ಇದರ ಪರಿಶೀಲನೆ ಮಾಡಿ, ನೀವು ಇಚ್ಛಿಸಿದಂತೆ ಮಾಡಿದರೆ ಸಾಕು.',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   },
//   {
   
//     language: 'Tamil',
//     chapter: 2,
//     verse: 39,
//     line1: 'இதிபரிதி அறிந்து, உள்ளன வகையில் விரிகிறது.',
//     line2: 'பழுதாகிய தவிர்க்க வேண்டிய விசைகள்.',
//     meaning: 'இந்த தவிர்க்கப்படுவதை தவிர்ப்பது அன்றும் தொலைக்காமல் இருப்பது அவசியம்.',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   },
//   {

//     language: 'Hindi',
//     chapter: 2,
//     verse: 39,
//     line1: "भयाद्रणादुपरतं मंस्यन्ते त्वां महारथाः ।",
//     line2: 'विमृश्यैतदशेषेण यथेच्छसि तथा कुरु ||',
//     meaning: 'अब मैंने तुम्हें यह गूढ़ ज्ञान बताया है। इसका चिंतन करो और जैसे चाहो वैसा करो।',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   },
//   {
    
//     language: 'Telugu',
//     chapter: 2,
//     verse: 39,
//     line1: 'ఇది నాకు అత్యంత ముఖ్యమైన విషయాలను చెప్తున్నాను,',
//     line2: 'ఎలా పరిగణించాలో, ఎలా వ్యవహరించాలో నిర్ణయించు.',
//     meaning: 'ఇది ఇప్పుడు నేను వివరించిన విషయాలు మీకు ఏ విధంగా బాగా చేయవచ్చు. మీరు నిర్ణయించుకోవాలి.',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   },
//   {
//     language: 'Malayalam',
//     chapter: 2,
//     verse: 39,
//     line1: 'ഇങ്ങനെ ഞാൻ നിന്നെ ധ്യാനത്തിന്റെ വഴിയെ വിശദീകരിച്ചിരിക്കുന്നു.',
//     line2: 'ഈ പരിശോധനയിൽ നിന്നുള്ള പഠനങ്ങൾ അനുസരിച്ച് പ്രവർത്തിക്കുക.',
//     meaning: 'ഈ ആശയം നിങ്ങളുടെ ഭാവനയിൽ എല്ലാം അനുസരിച്ച് ചിന്തിച്ച്, പ്രവർത്തിക്കുക.',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   },
//   {
//     language: 'Gujarati',
//     chapter: 2,
//     verse: 39,
//     line1: 'આજથી હું તમારે આ જ્ઞાનને સંક્ષિપ્ત રીતે સમજાવ છું.',
//     line2: 'તમારા મનોવિચારો અને કૃત્તિઓને ખૂબ જ અનુકૂળ બનાવવા માટે તમારા માર્ગ પર વિચારો.',
//     meaning: 'તમારા વિચારો અને કાર્યોથી આદેય તમને માર્ગદર્શન મળી શકે.',
//     __v: 0,
//     audio: 'https://www.holy-bhagavad-gita.org/public/audio/002_039.mp3'
//   }
// ];



