
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async analyzeSocialContent(content: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `قم بتحليل النص التالي المستخرج من منصات التواصل الاجتماعي وتصنيفه لأغراض أمنية: "${content}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              description: "التصنيف: تهديد مباشر، تحريض، خطاب كراهية، محتوى طبيعي"
            },
            riskLevel: {
              type: Type.STRING,
              description: "مستوى الخطورة: مرتفع، متوسط، منخفض"
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            confidence: {
              type: Type.NUMBER,
              description: "درجة الثقة من 0 إلى 1"
            },
            analysis: {
              type: Type.STRING,
              description: "شرح مختصر لسبب التصنيف"
            }
          },
          required: ["category", "riskLevel", "confidence"]
        }
      }
    });
    return JSON.parse(response.text);
  },

  async generateCaseSummary(caseDescription: string, evidenceNames: string[], officerName: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `بصفتك ضابط استخبارات مساعد للضابط ${officerName}، حلل هذه المعطيات: "${caseDescription}". الأدلة المتوفرة: ${evidenceNames.join(', ')}. المطلوب: كتابة خلاصة تحليلية جافة ومهنية باللغة العربية. ممنوع استخدام النجوم (*) أو السلالم (#) أو أي رموز تنسيق مارك داون. استخدم الأسطر الجديدة فقط للتنظيم.`,
    });
    return response.text;
  },

  async analyzeEvidenceWithContext(caseTitle: string, evidenceType: string, fileName: string, officerName: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `تحليل جنائي مجهري للدليل: "${fileName}" (النوع: ${evidenceType}) مقدم للضابط ${officerName}. سياق التحقيق الحالي: "${caseTitle}". استخرج المؤشرات الجرمية والاحتمالات التكتيكية. النص يجب أن يكون رسمياً جداً وخالياً تماماً من الرموز مثل النجوم والهاشتاجات.`,
    });
    return response.text;
  },

  async generateOfficialMilitaryReport(caseData: any, officerName: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `أنت رئيس غرفة العمليات المركزية. قم بكتابة تقرير عسكري رسمي متكامل حول القضية التالية: ${JSON.stringify(caseData)}.
      البروتوكول الإلزامي للتقرير:
      1. التنسيق: رسمي جداً (رأسية: قيادة المنطقة، التاريخ، الرقم).
      2. اللغة: عسكرية استخباراتية (بناءً على تقدير الموقف، تأكدت المعلومات، جاري المتابعة).
      3. لا تستخدم أي رموز مارك داون (ممنوع النجوم * أو الهاشتاجات #).
      4. المضمون: تقييم التهديد، الموقف الميداني، والتوصيات.
      5. الختام: توقيع الضابط ${officerName}.`,
    });
    return response.text;
  },

  async generateWantedPersonIntelligenceDossier(personData: any, officerName: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `بصفتك كبير محللي البيانات في وحدة الاستخبارات، قم بصياغة "ملف أمني سري" للمطلوب التالي: ${JSON.stringify(personData)}. 
      التقرير يجب أن يركز على:
      1. تحليل خطورة الهدف بناءً على علاقاته العائلية وانتماءاته الميدانية.
      2. تقدير الموقف حول أماكن تواجده المحتملة.
      3. التحذيرات الأمنية للقوة المكلفة بالقبض عليه.
      4. اللغة: صارمة، مهنية، عسكرية.
      5. لا تستخدم أي تنسيق مارك داون (نجوم أو هاشتاجات).`,
    });
    return response.text;
  }
};
